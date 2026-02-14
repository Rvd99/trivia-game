import { Landmark, Play } from "lucide-react";

export default function StartScreen({ onStart, totalQuestions }) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 animate-fade-in-up">
      {/* Icon badge */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl scale-150" />
        <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 shadow-xl">
          <Landmark className="w-14 h-14 text-white" />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-5xl sm:text-6xl font-black tracking-tight bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 bg-clip-text text-transparent mb-4">
        American History
      </h1>
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-4">
        Trivia Challenge
      </h2>

      {/* Decorative divider */}
      <div className="flex items-center gap-3 mb-5">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-300" />
        <div className="flex gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
        </div>
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-300" />
      </div>

      {/* Description */}
      <p className="text-lg text-gray-500 mb-10 max-w-sm leading-relaxed">
        Put your knowledge to the test with{" "}
        <span className="font-semibold text-gray-700">{totalQuestions} questions</span>{" "}
        spanning the founding of the nation to the modern era.
      </p>

      {/* Start button — hero element */}
      <button
        onClick={onStart}
        className="animate-pulse-glow group relative flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 cursor-pointer hover:scale-105 active:scale-100"
      >
        <Play className="w-6 h-6 fill-white transition-transform group-hover:scale-110" />
        Start Game
      </button>

      <p className="mt-6 text-sm text-gray-400">
        Multiple choice &middot; Instant feedback &middot; Track your score
      </p>
    </div>
  );
}
