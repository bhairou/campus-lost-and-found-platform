"use client";

import { useEffect, useRef, useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I can help you report, find, claim, or hand over an item." }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setMessages((current) => [...current, { role: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();
      setMessages((current) => [...current, { role: "bot", text: data.reply || "I could not answer that right now." }]);
    } catch {
      setMessages((current) => [...current, { role: "bot", text: "The assistant is unavailable. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const quickReplies = ["How do I report a lost item?", "How do I claim an item?", "Show Electronics items"];

  return (
    <div className="chatbot">
      {open && (
        <section className="chat-panel" aria-label="AI assistant">
          <header className="chat-header">
            <div><span className="chat-status"></span><div><b>Khojx Assistant</b><small>Online</small></div></div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`chat-message ${message.role}`}>{message.text}</div>
            ))}
            {loading && <div className="chat-message bot chat-loading"><span></span><span></span><span></span></div>}
            {messages.length === 1 && (
              <div className="chat-quick-replies">
                {quickReplies.map((reply) => <button type="button" key={reply} onClick={() => setInput(reply)}>{reply}</button>)}
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form className="chat-form" onSubmit={send}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about lost and found..." aria-label="Chat message" />
            <button type="submit" aria-label="Send message" disabled={loading}>➤</button>
          </form>
        </section>
      )}
      <button type="button" className="chat-toggle" onClick={() => setOpen((current) => !current)} aria-label={open ? "Close chat" : "Open chat"}>
        {open ? "×" : "AI"}
      </button>
    </div>
  );
}
