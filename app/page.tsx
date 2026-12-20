

"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
const DAILY_LIMIT = 5;  
const quickTools = [
    {
      label: "Video Script",
      prompt: "Write a 30-second viral video script about: ",
    },
    {
      label: "Viral Hook",
      prompt: "Give me 5 scroll-stopping hooks for a video about: ",
    },
    {
      label: "Product Description",
      prompt: "Write a short, high-converting product description for: ",
    },
    {
      label: "Customer Reply",
      prompt: "Write a polite, helpful reply to this customer message: ",
    },
  ];
async function sendMessage() {
  const text = message.trim();
  if (!text) return;
const sentCount = messages.filter((m) => m.role === "user").length;
    if (sentCount >= DAILY_LIMIT) {
      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          text: "Free limit reached (5 messages). Upgrade to WORLD AI Pro for unlimited chats!",
        },
      ]);
      return;
    } 
  setMessages((old) => [...old, { role: "user", text }]);
  setHistory((old) => (old.includes(text) ? old : [text, ...old]));
  setMessage("");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text }),
    });

    const data = await res.json();
    const replyText = res.ok
      ? data.reply
      : data.error || "Error getting reply.";

    setMessages((old) => [...old, { role: "assistant", text: replyText }]);
  } catch {
    setMessages((old) => [
      ...old,
      { role: "assistant", text: "Could not reach server. Try again." },
    ]);
  }
}
  function newChat() {
    setMessages([]);
    setMessage("");
  }

  return (
    <main className="flex h-screen overflow-hidden bg-[#090d18] text-white">
      {sidebarOpen && (
        <aside className="flex w-72 shrink-0 flex-col border-r border-white/10 bg-[#0d1322] p-5">
          <h1 className="mb-8 text-2xl font-black text-cyan-400">
            WORLD AI
          </h1>

          <button
            onClick={newChat}
            className="rounded-xl bg-cyan-500 p-3 font-bold text-black hover:bg-cyan-400"
          >
            + New Chat
          </button>

          <p className="mb-3 mt-8 text-xs font-bold uppercase tracking-widest text-gray-500">
            Recent Chats
          </p>

          <div className="flex-1 space-y-2 overflow-y-auto">
            {history.map((item, index) => (
              <div
                key={index}
                className="truncate rounded-lg bg-white/5 p-3 text-sm text-gray-300"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-5 text-sm text-gray-400">
            WORLD AI
            <p className="mt-1 text-xs">Your World. Your AI.</p>
          </div>
        </aside>
      )}

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/10 p-5">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg bg-white/10 px-3 py-2"
          >
            ☰
          </button>

          <h2 className="font-bold">WORLD AI Chat</h2>

          <span className="text-xs text-cyan-400">AI Workspace</span>
        </header>

        <div className="flex flex-1 flex-col overflow-y-auto px-5 py-8">
          {messages.length === 0 ? (
            <div className="m-auto text-center">
              <div className="mb-5 text-5xl">✦</div>
              <h2 className="text-3xl font-bold md:text-5xl">
                Welcome to <span className="text-cyan-400">WORLD AI</span>
              </h2>
              <p className="mt-4 text-gray-400">
                What would you like to explore today?
              </p>
            </div>
          ) : (
            <div className="mx-auto w-full max-w-3xl space-y-6">
              {messages.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-2xl p-5 ${
                    item.role === "user"
                      ? "ml-auto max-w-[85%] bg-cyan-500/15"
                      : "mr-auto max-w-[90%] border border-white/10 bg-[#131c2d]"
                  }`}
                >
                  <p className="mb-2 text-xs font-bold text-cyan-400">
                    {item.role === "user" ? "YOU" : "WORLD AI"}
                  </p>
                  <p className="whitespace-pre-wrap leading-7 text-gray-200">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mx-auto w-full max-w-3xl px-5 pb-6">
        <div className="mb-2 flex flex-wrap gap-2">
  {quickTools.map((tool) => (
    <button
      key={tool.label}
      type="button"
      onClick={() => setMessage(tool.prompt)}
      className="rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:bg-white/10"
    >
      {tool.label}
    </button>
  ))}
 <button
    type="button"
    onClick={() =>
     window.open("YOUR_COPIED_POLAR_LINK", "_blank", "noopener,noreferrer") 
    }
    className="rounded-full bg-cyan-400 px-3 py-1 text-xs font-semibold text-black hover:bg-cyan-300"
  >
    Upgrade to Pro
  </button> 
</div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#151e30] p-3">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Message WORLD AI..."
              className="min-w-0 flex-1 bg-transparent p-3 text-white outline-none"
            />

            <button
              onClick={sendMessage}
              className="rounded-xl bg-cyan-500 px-5 py-3 font-bold text-black hover:bg-cyan-400"
            >
              Send ↑
            </button>
          </div>

          <p className="mt-3 text-center text-xs text-gray-500">
            WORLD AI • AI services will be connected in the next stages.
          </p>
        </div>
      </section>
    </main>
  );
}
