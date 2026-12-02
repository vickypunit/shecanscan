"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Send, Sparkles, X } from "lucide-react";
import knowledge from "@/data/chatbot-knowledge.json";
import { isMedicalAdviceRequest, matchSmallTalk } from "@/lib/smalltalk";
import { medicalSafetyReply } from "@/data/smalltalk";

type ChatMessage = {
  role: "assistant" | "user";
  text: string;
  linkLabel?: string;
  linkUrl?: string;
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s\u0900-\u097f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function safeInternalLink(url: string) {
  return url.startsWith("/") && !url.startsWith("//");
}

function safeExternalLink(url: string) {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

function findAnswer(message: string) {
  const query = normalize(message);
  const queryWords = new Set(query.split(" ").filter((word) => word.length > 2));
  let best: (typeof knowledge.entries)[number] | undefined;
  let bestScore = 0;

  for (const entry of knowledge.entries) {
    let score = 0;
    for (const rawKeyword of entry.keywords) {
      const keyword = normalize(rawKeyword);
      if (!keyword) continue;
      if (query === keyword) score += 5;
      else if (keyword.includes(" ") && query.includes(keyword)) score += 4;
      else if (!keyword.includes(" ") && queryWords.has(keyword)) score += 2.5;
    }
    if (score > bestScore) {
      best = entry;
      bestScore = score;
    }
  }

  return bestScore >= 2.5 ? best : undefined;
}

const greeting: ChatMessage = {
  role: "assistant",
  text: "Hi, I'm Sia! I can help with appointments, contact details, and general information about SheCanScan. What would you like to know?",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const suggestions = useMemo(
    () => knowledge.entries.filter((entry) => entry.suggested).slice(0, 4),
    [],
  );

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open && messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const sendMessage = (rawMessage: string) => {
    const text = rawMessage.trim();
    if (!text) return;

    const smallTalk = matchSmallTalk(text);
    let answer: ChatMessage;
    if (smallTalk) {
      answer = {
        role: "assistant",
        text: smallTalk.reply,
      };
    } else if (isMedicalAdviceRequest(text)) {
      answer = {
        role: "assistant",
        text: medicalSafetyReply,
        linkLabel: "Contact us",
        linkUrl: "/contact/",
      };
    } else {
      const match = findAnswer(text);
      answer = match
        ? {
            role: "assistant",
            text: match.answer,
            linkLabel: match.linkLabel,
            linkUrl: match.linkUrl,
          }
        : {
            role: "assistant",
            text: knowledge.fallback.answer,
            linkLabel: knowledge.fallback.linkLabel,
            linkUrl: knowledge.fallback.linkUrl,
          };
    }

    setMessages((current) => [...current, { role: "user", text }, answer]);
    setInput("");
  };

  const startNewChat = () => {
    setMessages([greeting]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      {open && (
        <section className="chatbot-panel" role="dialog" aria-modal="false" aria-labelledby="chatbot-title">
          <header className="chatbot-header">
            <span className="chatbot-avatar"><Sparkles size={19} /></span>
            <div className="chatbot-heading">
              <h2 id="chatbot-title">Sia <span>· SheCanScan Assistant</span></h2>
              <p><span className="chatbot-status" /> Here to help</p>
            </div>
            <button className="chatbot-reset" type="button" aria-label="Start a new chat" title="Start a new chat" onClick={startNewChat}>
              <RotateCcw size={17} />
            </button>
            <button className="chatbot-close" type="button" aria-label="Close chatbot" onClick={() => setOpen(false)}>
              <X size={19} />
            </button>
          </header>

          <div ref={messagesRef} className="chatbot-messages" role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <div className={`chatbot-message chatbot-message-${message.role}`} key={`${message.role}-${index}`}>
                <p>{message.text}</p>
                {message.linkUrl && message.linkLabel && (
                  safeInternalLink(message.linkUrl) ? (
                    <Link className="chatbot-answer-link" href={message.linkUrl}>
                      {message.linkLabel} <ArrowUpRight size={14} />
                    </Link>
                  ) : safeExternalLink(message.linkUrl) ? (
                    <a className="chatbot-answer-link" href={message.linkUrl} target="_blank" rel="noreferrer">
                      {message.linkLabel} <ArrowUpRight size={14} />
                    </a>
                  ) : null
                )}
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="chatbot-suggestions">
              <span>Popular questions</span>
              {suggestions.map((suggestion) => (
                <button key={suggestion.question} type="button" onClick={() => sendMessage(suggestion.question)}>
                  {suggestion.question}
                </button>
              ))}
            </div>
          )}

          <form
            className="chatbot-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question..."
              aria-label="Type your question"
              maxLength={300}
            />
            <button type="submit" aria-label="Send question" disabled={!input.trim()}>
              <Send size={17} />
            </button>
          </form>
          <p className="chatbot-disclaimer">General website information only. Do not share personal or medical details.</p>
        </section>
      )}

      <button
        className={`chatbot-launcher${open ? " chatbot-launcher-open" : ""}`}
        type="button"
        aria-label={open ? "Close SheCanScan assistant" : "Chat with SheCanScan"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X size={23} />
        ) : (
          <span className="chatbot-girl" aria-hidden="true">
            <svg viewBox="0 0 64 64" role="presentation">
              <circle cx="32" cy="32" r="32" fill="#fff0f6" />
              <path d="M12 61c1-12 8-19 20-19s19 7 20 19" fill="#8a5bd1" />
              <path d="M20 28c0-13 5-20 13-20 10 0 15 8 14 22l-3 15H20z" fill="#38234f" />
              <path d="M23 27c0-9 4-14 11-14s11 5 11 14v8c0 8-5 13-11 13s-11-5-11-13z" fill="#f1bf9f" />
              <path d="M22 28c1-11 5-17 13-17 7 0 11 5 12 13-5-1-8-4-10-8-3 5-8 9-15 12" fill="#38234f" />
              <circle cx="30" cy="32" r="1.2" fill="#38234f" />
              <circle cx="39" cy="32" r="1.2" fill="#38234f" />
              <path d="M31 39c2 2 5 2 7 0" fill="none" stroke="#a34f65" strokeLinecap="round" strokeWidth="1.5" />
              <path d="m27 44 5 5 5-5" fill="#fff" />
              <path d="M32 49v12" stroke="#d8c6f5" strokeWidth="2" />
            </svg>
            <span className="chatbot-wave">👋</span>
          </span>
        )}
      </button>
      {!open && (
        <button className="chatbot-hint" type="button" onClick={() => setOpen(true)} aria-label="Open chat with Sia">
          <span>Hi! How may I help you?</span>
        </button>
      )}
    </>
  );
}
