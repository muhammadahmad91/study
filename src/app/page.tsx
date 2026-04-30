import Summarizer from "@/components/Summarizer";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center 'bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white px-4">

      {/* CENTER WRAPPER */}
      <div className="text-center w-full max-w-3xl">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-300 drop-shadow-md">
          📚 AI Study Notes Summarizer
        </h1>

        {/* SUB TEXT */}
        <p className="text-slate-400 mt-3">
          Paste your notes and get clean, short summaries instantly
        </p>

        {/* TOOL CARD (CENTERED) */}
        <div className="mt-10 flex justify-center">
          <Summarizer />
        </div>

      </div>

    </main>
  );
}