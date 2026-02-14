import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const labels = ["A", "B", "C", "D"];

export default function Question({ data, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);

  const handleSelect = (option) => {
    if (locked) return;
    setSelected(option);
    setLocked(true);

    const isCorrect = option === data.answer;

    setTimeout(() => {
      onAnswer(isCorrect);
      setSelected(null);
      setLocked(false);
    }, 1200);
  };

  const optionClass = (option) => {
    const base =
      "w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all duration-200 flex items-center gap-4";

    if (!locked) {
      return `${base} border-gray-200 bg-white hover:border-blue-400 hover:bg-blue-50/60 hover:shadow-md cursor-pointer`;
    }

    if (option === data.answer) {
      return `${base} border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm shadow-emerald-100`;
    }

    if (option === selected && option !== data.answer) {
      return `${base} border-red-400 bg-red-50 text-red-800`;
    }

    return `${base} border-gray-100 bg-gray-50/50 opacity-50`;
  };

  const labelClass = (option) => {
    const base = "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors duration-200";
    if (locked && option === data.answer) return `${base} bg-emerald-500 text-white`;
    if (locked && option === selected && option !== data.answer) return `${base} bg-red-400 text-white`;
    if (!locked) return `${base} bg-blue-100 text-blue-700 group-hover:bg-blue-200`;
    return `${base} bg-gray-200 text-gray-400`;
  };

  return (
    <div className="w-full animate-fade-in-up">
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-8 leading-snug">
          {data.question}
        </h2>
        <div className="grid gap-3">
          {data.options.map((option, i) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={locked}
              className={`group ${optionClass(option)}`}
            >
              <span className={labelClass(option)}>{labels[i]}</span>
              <span className="flex-1">{option}</span>
              {locked && option === data.answer && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {locked && option === selected && option !== data.answer && (
                <XCircle className="w-5 h-5 text-red-500 shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
