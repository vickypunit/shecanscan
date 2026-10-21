/**
 * SheCanScan slot booking backend (Google Apps Script, bound to a Google Sheet).
 *  - GET  ?action=slots&date=YYYY-MM-DD  -> which times are already booked (no personal data)
 *  - POST (JSON text) -> validates, blocks double booking, saves a row, sends email
 */

// ===== SETTINGS (keep the slot rules same as src/lib/booking-config.ts) =====
var NOTIFY_EMAIL = "info@shecanscan.com"; // booking mails come here (comma separated allowed)
var SHEET_NAME = "Bookings";
var OPEN_DAYS = [1, 2, 3, 4, 5, 6]; // 0 = Sunday ... 6 = Saturday
var OPEN_TIME = "10:00";
var CLOSE_TIME = "18:00";
var SLOT_MINUTES = 30;
var BOOK_AHEAD_DAYS = 60;
var MIN_NOTICE_MINUTES = 60;
var MAX_ACTIVE_PER_PHONE = 3;
var SCREENINGS = [
  "Breast health screening",
  "Cervical health screening",
  "Breast + Cervical screening",
  "Not sure / general consultation",
];
// ===========================================================================

var TZ = "Asia/Kolkata";
var HEADERS = ["Reference", "Created", "Date", "Time", "Name", "Phone", "Email", "Screening", "Status"];
// column numbers (1-based)
var C = { REF: 1, CREATED: 2, DATE: 3, TIME: 4, NAME: 5, PHONE: 6, EMAIL: 7, SCREENING: 8, STATUS: 9 };

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function toMin(t) {
  var p = t.split(":");
  return Number(p[0]) * 60 + Number(p[1]);
}
function pad(n) { return (n < 10 ? "0" : "") + n; }

function validSlots() {
  var res = [];
  for (var t = toMin(OPEN_TIME); t + SLOT_MINUTES <= toMin(CLOSE_TIME); t += SLOT_MINUTES) {
    res.push(pad(Math.floor(t / 60)) + ":" + pad(t % 60));
  }
  return res;
}

function nowIST() {
  var now = new Date();
  var date = Utilities.formatDate(now, TZ, "yyyy-MM-dd");
  var hhmm = Utilities.formatDate(now, TZ, "HH:mm");
  return { date: date, minutes: toMin(hhmm) };
}

function addDays(date, days) {
  var p = date.split("-").map(Number);
  var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + days));
  return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
}

function weekday(date) {
  var p = date.split("-").map(Number);
  return new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
}

function label(hhmm) {
  var p = hhmm.split(":").map(Number);
  var h12 = p[0] % 12 === 0 ? 12 : p[0] % 12;
  return h12 + ":" + pad(p[1]) + " " + (p[0] >= 12 ? "PM" : "AM");
}

function prettyDate(date) {
  var p = date.split("-").map(Number);
  var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return names[weekday(date)] + ", " + p[2] + " " + months[p[1] - 1] + " " + p[0];
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Sheets may turn "2026-10-20" / "10:30" into Date objects if someone edits by hand; normalise. */
function cellDate(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, "yyyy-MM-dd");
  return String(v).trim();
}
function cellTime(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, "HH:mm");
  var s = String(v).trim();
  var m = s.match(/^(\d{1,2}):(\d{2})/);
  return m ? pad(Number(m[1])) + ":" + m[2] : s;
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    // keep date/time/phone as plain text so Sheets does not reformat them
    sh.getRange(1, C.DATE, sh.getMaxRows(), 2).setNumberFormat("@");
    sh.getRange(1, C.PHONE, sh.getMaxRows(), 1).setNumberFormat("@");
  }
  return sh;
}

/** Returns [{date, time, phone, status}] for all rows. */
function readRows(sh) {
  var last = sh.getLastRow();
  if (last < 2) return [];
  var vals = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
  return vals.map(function (r) {
    return {
      date: cellDate(r[C.DATE - 1]),
      time: cellTime(r[C.TIME - 1]),
      phone: String(r[C.PHONE - 1]).trim(),
      status: String(r[C.STATUS - 1]).trim().toLowerCase(),
    };
  });
}

function isActive(row) {
  return row.status !== "cancelled";
}

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.action !== "slots" || !/^\d{4}-\d{2}-\d{2}$/.test(p.date || "")) {
      return out({ ok: false, error: "Bad request" });
    }
    var booked = readRows(getSheet())
      .filter(function (r) { return isActive(r) && r.date === p.date; })
      .map(function (r) { return r.time; });
    return out({ ok: true, booked: booked });
  } catch (err) {
    return out({ ok: false, error: "Could not load slots" });
  }
}

function doPost(e) {
  var b;
  try {
    b = JSON.parse(e.postData.contents);
  } catch (err) {
    return out({ ok: false, error: "Invalid request." });
  }

  // honeypot: bots fill the hidden field -> pretend success, save nothing
  if (b.website && String(b.website).trim() !== "") return out({ ok: true, reference: "SCS-000000" });

  var name = String(b.name || "").trim();
  var phone = String(b.phone || "").replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  var email = String(b.email || "").trim().toLowerCase();
  var screening = String(b.screening || "");
  var date = String(b.date || "");
  var slot = String(b.slot || "");

  if (name.length < 2 || name.length > 80) return out({ ok: false, error: "Please enter your name." });
  if (!/^[6-9]\d{9}$/.test(phone)) return out({ ok: false, error: "Enter a valid 10-digit mobile number." });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out({ ok: false, error: "Enter a valid email address." });
  if (SCREENINGS.indexOf(screening) === -1) return out({ ok: false, error: "Please choose a screening type." });
  if (b.consent !== true) return out({ ok: false, error: "Please agree before continuing." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return out({ ok: false, error: "Please choose a date." });
  if (validSlots().indexOf(slot) === -1) return out({ ok: false, error: "Please choose a valid time slot." });

  var now = nowIST();
  if (OPEN_DAYS.indexOf(weekday(date)) === -1) return out({ ok: false, error: "We are closed on that day." });
  if (date < now.date || date > addDays(now.date, BOOK_AHEAD_DAYS)) {
    return out({ ok: false, error: "That date is not available for booking." });
  }
  if (date === now.date && toMin(slot) < now.minutes + MIN_NOTICE_MINUTES) {
    return out({ ok: false, error: "That time has already passed. Please choose a later slot." });
  }

  // The lock makes "check slot is free" + "save row" one atomic step: no double booking.
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return out({ ok: false, error: "Server is busy. Please try again." });
  }

  var reference;
  try {
    var sh = getSheet();
    var rows = readRows(sh).filter(isActive);

    if (rows.some(function (r) { return r.date === date && r.time === slot; })) {
      return out({ ok: false, error: "slot_taken" });
    }
    var upcoming = rows.filter(function (r) { return r.phone === phone && r.date >= now.date; }).length;
    if (upcoming >= MAX_ACTIVE_PER_PHONE) {
      return out({ ok: false, error: "This number already has several upcoming bookings. Please call us to change them." });
    }

    reference = "SCS-" + Utilities.getUuid().replace(/-/g, "").substring(0, 6).toUpperCase();
    var created = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd HH:mm");
    var rowIndex = sh.getLastRow() + 1;
    sh.getRange(rowIndex, C.DATE, 1, 2).setNumberFormat("@");
    sh.getRange(rowIndex, C.PHONE, 1, 1).setNumberFormat("@");
    sh.getRange(rowIndex, 1, 1, HEADERS.length).setValues([
      [reference, created, date, slot, name, phone, email, screening, "confirmed"],
    ]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  // Emails (booking is already saved; a mail failure must not lose it)
  var when = prettyDate(date) + ", " + label(slot);
  var row = function (k, v) {
    return '<tr><td style="padding:6px 14px 6px 0;color:#6a6083">' + k + '</td><td style="padding:6px 0"><b>' + esc(v) + "</b></td></tr>";
  };
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email || "",
      subject: "New slot booking: " + when + " - " + name,
      htmlBody:
        '<div style="font-family:Arial,sans-serif;font-size:15px;color:#221a3b"><h2 style="margin:0 0 12px">New slot booking</h2><table>' +
        row("Reference", reference) + row("Date & time", when) + row("Screening", screening) +
        row("Name", name) + row("Phone", phone) + row("Email", email || "Not given") + "</table></div>",
    });
  } catch (err) {
    console.error("admin mail failed: " + err);
  }
  if (email) {
    try {
      MailApp.sendEmail({
        to: email,
        subject: "Your SheCanScan slot: " + when,
        htmlBody:
          '<div style="font-family:Arial,sans-serif;font-size:15px;color:#221a3b"><h2 style="margin:0 0 12px">Your slot is booked</h2><p>Hello ' +
          esc(name) + ", your slot at SheCanScan is reserved.</p><table>" +
          row("Reference", reference) + row("Date & time", when) + row("Screening", screening) +
          '</table><p style="color:#6a6083;margin-top:16px">Need to change or cancel? Please contact us with your reference number.</p></div>',
      });
    } catch (err) {
      console.error("customer mail failed: " + err);
    }
  }

  return out({ ok: true, reference: reference });
}
