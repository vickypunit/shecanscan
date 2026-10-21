"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { X, User, Mail, Phone, MessageSquare, Lock, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "918800633291";

const css = `
.qm-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);overflow-y:auto;}
.qm-modal{position:relative;display:flex;align-items:stretch;width:100%;max-width:1000px;margin:auto;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,.35);font-family:inherit;}
.qm-close{position:absolute;top:14px;right:14px;z-index:20;width:38px;height:38px;border-radius:50%;background:#fff;border:none;box-shadow:0 2px 8px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;color:#334155;cursor:pointer;padding:0;}
.qm-close:hover{background:#f1f5f9;}
.qm-left{position:relative;width:54%;flex-shrink:0;min-height:560px;background:#f7c9e0;overflow:hidden;}
.qm-left img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center bottom;display:block;}
.qm-right{width:46%;padding:28px 32px;display:flex;flex-direction:column;justify-content:center;background:#fff;box-sizing:border-box;}
.qm-eyebrow{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
.qm-eyebrow i{display:block;width:28px;height:2px;background:#e11d74;}
.qm-eyebrow span{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#e11d74;}
.qm-title{margin:0;font-size:30px;line-height:1.1;font-weight:800;color:#1e1b4b;letter-spacing:-.01em;font-family:inherit;}
.qm-sub{margin:8px 0 16px;font-size:13px;color:#64748b;line-height:1.45;}
.qm-form{display:flex;flex-direction:column;gap:10px;margin:0;}
.qm-field{position:relative;}
.qm-field svg.qm-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:17px;height:17px;color:#94a3b8;pointer-events:none;}
.qm-field.qm-ta svg.qm-icon{top:18px;transform:none;}
.qm-field input,.qm-field textarea{display:block;width:100%;box-sizing:border-box;padding:12px 14px 12px 42px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;font-size:14px;font-family:inherit;color:#1e293b;outline:none;transition:border-color .15s, box-shadow .15s;}
.qm-field textarea{resize:none;min-height:76px;}
.qm-field input::placeholder,.qm-field textarea::placeholder{color:#94a3b8;}
.qm-field input:focus,.qm-field textarea:focus{border-color:#e11d74;box-shadow:0 0 0 3px rgba(225,29,116,.15);}
.qm-submit{margin-top:4px;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 24px;border:none;border-radius:999px;background:linear-gradient(to right,#e11d74,#6d3fc0);color:#fff;font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;cursor:pointer;font-family:inherit;box-shadow:0 10px 24px rgba(109,63,192,.25);transition:transform .15s, opacity .15s;}
.qm-submit:hover{opacity:.92;transform:translateY(-2px);}
.qm-note{margin-top:12px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.5px;color:#94a3b8;text-align:center;}
.qm-note svg{flex-shrink:0;}
@media (max-width:767px){
  .qm-left{display:none;}
  .qm-right{width:100%;padding:56px 22px 28px;}
  .qm-title{font-size:26px;}
}
`;

export default function QuoteModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Har page change / refresh par popup band ho, aur 10 second baad dobara khule
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000);
    return () => {
      clearTimeout(timer);
      setIsOpen(false);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text =
      `Hello SheCanScan, I would like to request a quote.\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Mobile: ${formData.phone}\n` +
      `Message: ${formData.message}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");

    setFormData({ name: "", email: "", phone: "", message: "" });
    handleClose();
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="qm-overlay" onClick={handleClose}>
      <style>{css}</style>

      <div className="qm-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="qm-close" onClick={handleClose} aria-label="Close">
          <X size={20} />
        </button>

        {/* LEFT: design image */}
        <div className="qm-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/quote-left.png" alt="Women's Health Today, Brighter Tomorrows" />
        </div>

        {/* RIGHT: form */}
        <div className="qm-right">
          <div className="qm-eyebrow">
            <i />
            <span>Let&apos;s Connect</span>
          </div>
          <h3 className="qm-title">REQUEST A QUOTE</h3>
          <p className="qm-sub">
            Fill out the form below and our team will get back to you shortly.
          </p>

          <form className="qm-form" onSubmit={handleSubmit}>
            <div className="qm-field">
              <User className="qm-icon" />
              <input type="text" name="name" required value={formData.name}
                onChange={handleChange} placeholder="Your Name *" />
            </div>

            <div className="qm-field">
              <Mail className="qm-icon" />
              <input type="email" name="email" required value={formData.email}
                onChange={handleChange} placeholder="Email Address *" />
            </div>

            <div className="qm-field">
              <Phone className="qm-icon" />
              <input type="tel" name="phone" required value={formData.phone}
                onChange={handleChange} placeholder="Mobile Number *" />
            </div>

            <div className="qm-field qm-ta">
              <MessageSquare className="qm-icon" />
              <textarea name="message" required rows={3} value={formData.message}
                onChange={handleChange} placeholder="Your Message *" />
            </div>

            <button type="submit" className="qm-submit">
              Submit Enquiry <ArrowRight size={18} />
            </button>
          </form>

          <div className="qm-note">
            <Lock size={13} />
            <span>Your information is kept secure and will only be used to respond to your enquiry.</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}