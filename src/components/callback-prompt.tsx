"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/data/site";

export function CallbackPrompt() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("scs-callback-dismissed-v3")) return;
    } catch {}
    const timer = window.setTimeout(() => setShow(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);
  const close = () => {
    try {
      sessionStorage.setItem("scs-callback-dismissed-v3", "1");
    } catch {}
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          className="callback-prompt"
          role="dialog"
          aria-label="Ask us a question"
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
        >
          <button className="callback-close" aria-label="Dismiss" onClick={close}>
            <X size={17} />
          </button>
          <span className="card-icon pulse-ring">
            <MessageCircle size={22} />
          </span>
          <p className="eyebrow">HERE TO HELP</p>
          <h2>Can we answer a question?</h2>
          <p>Our center is getting ready. Reach out if you’d like more information.</p>
          <a className="button" href={whatsappHref()}>
            Message on WhatsApp
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
