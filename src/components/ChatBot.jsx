import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ChatAvatar3D from "./ChatAvatar3D";

const initialMessages = [
  { sender: "bot", text: "Hallo! Wie kann ich Ihnen helfen? (Lead-Qualifizierung, Terminbuchung, FAQ)" },
];

const ChatBot = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (open) return setShowTooltip(false);
    const show = () => setShowTooltip(true);
    const hide = () => setShowTooltip(false);
    const interval = setInterval(() => {
      show();
      setTimeout(hide, 3000);
    }, 12000);
    const initial = setTimeout(show, 5000);
    const initialHide = setTimeout(hide, 8000);
    return () => {
      clearInterval(interval);
      clearTimeout(initial);
      clearTimeout(initialHide);
    };
  }, [open]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { sender: "user", text: input }]);
    setTimeout(() => {
      setMessages((m) => [...m, { sender: "bot", text: "Danke! Wir können hier Leads qualifizieren, Termine buchen oder FAQs beantworten." }]);
    }, 700);
    setInput("");
  };

  return (
    <>
      {!open && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
          <motion.button
            title="Hilfe"
            className="bg-transparent rounded-full shadow-lg flex items-center justify-center w-16 h-16 hover:opacity-90 transition border-2 border-transparent"
            animate={showTooltip ? { scale: [1, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            aria-label="Hilfe"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1f1b2e] to-[#2a2438] flex items-center justify-center overflow-hidden" style={{ boxShadow: '0 6px 18px rgba(0,0,0,0.35)' }}>
              <ChatAvatar3D onClick={() => setOpen(true)} />
            </div>
          </motion.button>

          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="mb-2 mr-2 px-4 py-2 bg-white text-[#915eff] rounded-lg shadow-lg border border-[#915eff] text-sm font-semibold"
              >
                Brauchen Sie Hilfe?
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.28 }}
            className="fixed bottom-6 right-6 bg-white rounded-lg shadow-lg w-80 max-w-[320px] z-50 border border-gray-300"
          >
            <div className="bg-[#915eff] text-white px-4 py-2 rounded-t-lg font-bold flex justify-between items-center">
              <span>AI-ChatBot</span>
              <button className="text-white text-lg font-bold ml-2 hover:text-gray-200" onClick={() => setOpen(false)} title="Schließen">×</button>
            </div>

            <div className="p-4 h-64 overflow-y-auto flex flex-col gap-2">
              {messages.map((msg, idx) => (
                <div key={idx} className={`text-sm ${msg.sender === "bot" ? "text-gray-700" : "text-right text-blue-600"}`}>
                  {msg.text}
                </div>
              ))}
            </div>

            <form className="flex border-t border-gray-200 w-full" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
              <input
                className="flex-1 px-2 py-2 outline-none text-sm rounded-bl-lg min-w-0"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ihre Nachricht..."
              />
              <button type="submit" className="bg-[#915eff] text-white px-3 py-2 font-bold rounded-none rounded-br-lg" style={{ width: 80 }}>Senden</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
