import { Zap } from "lucide-react";

export default function ProgressBar({ current, total, score }) {
  const pct = ((current) / total) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center text-sm font-semibold mb-3">
        <span className="text-gray-600">
          Question <span className="text-blue-600">{current + 1}</span> of {total}
        </span>
        <span className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
          <Zap className="w-3.5 h-3.5 fill-blue-500 text-blue-500" />
          {score} point{score !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
