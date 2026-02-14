import { Trophy, RotateCcw, Star, Medal, Target } from "lucide-react";

export default function ResultScreen({ score, total, onRestart }) {
  const pct = Math.round((score / total) * 100);

  let message, color, badgeGradient;
  if (pct >= 90) {
    message = "Outstanding! You're a true history buff!";
    color = "text-amber-600";
    badgeGradient = "from-amber-400 to-yellow-500";
  } else if (pct >= 70) {
    message = "Great job! You really know your history!";
    color = "text-emerald-600";
    badgeGradient = "from-emerald-400 to-green-500";
  } else if (pct >= 50) {
    message = "Not bad! Keep studying and you'll be an expert!";
    color = "text-blue-600";
    badgeGradient = "from-blue-400 to-indigo-500";
  } else {
    message = "Keep learning! History is full of amazing stories.";
    color = "text-gray-500";
    badgeGradient = "from-gray-400 to-slate-500";
  }

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 animate-fade-in-up">
      {/* Trophy icon */}
      <div className="relative mb-6">
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${badgeGradient} opacity-20 blur-xl scale-150`} />
        <div className={`relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${badgeGradient} shadow-xl`}>
          <Trophy className="w-12 h-12 text-white" />
        </div>
      </div>

      <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-2">
        Game Over!
      </h2>

      <p className={`text-lg font-semibold mb-8 ${color}`}>{message}</p>

      {/* Score card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 px-8 py-8 mb-8 w-full max-w-sm">
        <div className="text-6xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-1">
          {score}/{total}
        </div>
        <div className="text-gray-400 text-sm font-semibold tracking-wide uppercase mb-4">
          {pct}% correct
        </div>

        {/* Stats row */}
        <div className="flex justify-center gap-6 pt-4 border-t border-gray-100">
          <div className="flex flex-col items-center gap-1">
            <Target className="w-5 h-5 text-emerald-500" />
            <span className="text-lg font-bold text-gray-800">{score}</span>
            <span className="text-xs text-gray-400">Correct</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Medal className="w-5 h-5 text-blue-500" />
            <span className="text-lg font-bold text-gray-800">{total}</span>
            <span className="text-xs text-gray-400">Total</span>
          </div>
        </div>

        {/* Stars */}
        <div className="flex justify-center gap-1 mt-5">
          {Array.from({ length: total }, (_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < score
                  ? "text-amber-400 fill-amber-400"
                  : "text-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="group flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 cursor-pointer hover:scale-105 active:scale-100"
      >
        <RotateCcw className="w-5 h-5 transition-transform group-hover:-rotate-180 duration-500" />
        Play Again
      </button>
    </div>
  );
}
