# Slot booking setup (Google Sheet, ~10 min, no database)

## 1. Make the Sheet + script
1. Go to sheets.google.com -> new blank sheet, name it "SheCanScan Bookings".
2. Menu **Extensions -> Apps Script**. Delete the sample code.
3. Open `google-apps-script/Code.gs` from this project, copy everything, paste it there.
4. At the top, change `NOTIFY_EMAIL` to the email where booking mails should arrive.
5. Save (Ctrl+S).

## 2. Deploy as a web app
1. Click **Deploy -> New deployment -> type: Web app**.
2. *Execute as*: **Me**. *Who has access*: **Anyone**.
3. Click Deploy, then **Authorize access** (choose your Google account -> Advanced -> Go to project -> Allow).
   This permission is needed so the script can write to the Sheet and send mail.
4. Copy the **Web app URL** (ends with `/exec`).

## 3. Connect the website
Copy `.env.local.example` to `.env.local`, paste the URL, then:
```bash
npm run build     # static export -> out/
```
(If your hosting builds the site for you, add `NEXT_PUBLIC_BOOKING_API_URL` there too.)

## Daily use
- Every booking is a new row in the **Bookings** tab (the script creates it on the first booking).
- Mails: sent from the Google account that deployed the script. Free Gmail limit is ~100 mails/day.
- **Cancel a booking**: change its `Status` cell to `cancelled` -> the slot becomes free again.
- Do not rename the Bookings tab or its column order.
- Change timings/days/screenings: edit the top of `Code.gs` AND `src/lib/booking-config.ts`
  (keep both same). After editing Code.gs: **Deploy -> Manage deployments -> edit -> New version**.
