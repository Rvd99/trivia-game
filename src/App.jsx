import { useState, useMemo, useCallback } from "react";
import questionsData from "./data/questions";
import StartScreen from "./components/StartScreen";
import ProgressBar from "./components/ProgressBar";
import Question from "./components/Question";
import ResultScreen from "./components/ResultScreen";

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const [phase, setPhase] = useState("start"); // start | playing | finished
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const startGame = useCallback(() => {
    setQuestions(shuffle(questionsData));
    setCurrentIndex(0);
    setScore(0);
    setPhase("playing");
  }, []);

  const handleAnswer = useCallback(
    (isCorrect) => {
      if (isCorrect) setScore((s) => s + 1);
      const next = currentIndex + 1;
      if (next >= questions.length) {
        setPhase("finished");
      } else {
        setCurrentIndex(next);
      }
    },
    [currentIndex, questions.length]
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4 overflow-hidden">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-purple-200/20 blur-3xl" />
      <div className="relative w-full max-w-xl z-10">
        {phase === "start" && (
          <StartScreen
            onStart={startGame}
            totalQuestions={questionsData.length}
          />
        )}

        {phase === "playing" && questions.length > 0 && (
          <div>
            <ProgressBar
              current={currentIndex}
              total={questions.length}
              score={score}
            />
            <Question
              key={questions[currentIndex].id}
              data={questions[currentIndex]}
              onAnswer={handleAnswer}
            />
          </div>
        )}

        {phase === "finished" && (
          <ResultScreen
            score={score}
            total={questions.length}
            onRestart={startGame}
          />
        )}
      </div>
    </div>
  );
}

export default App;
