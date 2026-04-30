"use client";

import { useState } from "react";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);

    const res = await fetch("/api/summarize", {
      method: "POST",
      body: JSON.stringify({ text }),
    });

    const data = await res.json();
    setResult(data.summary);

    setLoading(false);
  };

  return (
    <div className="w-full max-w-xl bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-2xl p-6 shadow-lg">

      {/* TEXT AREA */}
      <textarea
        className="w-full h-40 p-4 rounded-xl bg-slate-800 text-slate-100 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        placeholder="Paste your long notes here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* BUTTON */}
      <button
        onClick={handle}
        className="mt-4 w-full py-3 rounded-xl font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition shadow-md"
      >
        {loading ? "Summarizing..." : "✨ Generate Summary"}
      </button>

      {/* OUTPUT */}
      {result && (
        <div className="mt-6 p-4 bg-slate-800 border border-slate-600 rounded-xl text-slate-200 text-left">
          {result}
        </div>
      )}

    </div>
  );
}