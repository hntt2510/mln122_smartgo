import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Sparkles } from "lucide-react";

const quizQuestions = [
  {
    id: 1,
    question: "Theo C. Mác, tích lũy tư bản là gì?",
    options: [
      "Tích góp tiền tiết kiệm",
      "Chuyển hóa giá trị thặng dư thành tư bản bổ sung",
      "Đầu tư vào bất động sản",
      "Mua cổ phiếu"
    ],
    correct: 1,
    explanation:
      "Tích lũy tư bản là quá trình chuyển hóa một phần giá trị thặng dư thành tư bản để mở rộng sản xuất trên quy mô lớn hơn."
  },
  {
    id: 2,
    question: "SmartGo chiếm bao nhiêu % thị phần?",
    options: ["50%", "60%", "70%", "80%"],
    correct: 2,
    explanation:
      "Theo tình huống, SmartGo chiếm 70% thị phần sau 3 năm phát triển."
  },
  {
    id: 3,
    question: "Đặc điểm nào KHÔNG phải của độc quyền theo Lênin?",
    options: [
      "Tập trung sản xuất và tư bản",
      "Tư bản tài chính",
      "Cạnh tranh hoàn hảo",
      "Xuất khẩu tư bản"
    ],
    correct: 2,
    explanation:
      "Cạnh tranh hoàn hảo là đối lập với độc quyền, không phải đặc điểm của nó."
  },
  {
    id: 4,
    question: "Tác động TIÊU CỰC của độc quyền SmartGo là?",
    options: [
      "Tạo việc làm",
      "Giảm cạnh tranh lành mạnh",
      "Thúc đẩy công nghệ",
      "Thu hút FDI"
    ],
    correct: 1,
    explanation:
      "Vị thế độc quyền khiến cạnh tranh giảm, các doanh nghiệp nhỏ khó tồn tại."
  },
  {
    id: 5,
    question: "Vai trò của Nhà nước với độc quyền là?",
    options: [
      "Bảo vệ độc quyền",
      "Không can thiệp",
      "Giám sát và điều tiết",
      "Quốc hữu hóa toàn bộ"
    ],
    correct: 2,
    explanation:
      "Nhà nước cần giám sát, điều tiết để tránh lạm dụng vị thế độc quyền nhưng vẫn khuyến khích đổi mới."
  }
];

const confettiColors = ["#2563eb", "#dc2626", "#f59e0b", "#3b82f6", "#10b981", "#f8fafc"];

function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -40, x: Math.random() * window.innerWidth }}
          animate={{ y: window.innerHeight + 40 }}
          transition={{ duration: 2 + Math.random(), delay: Math.random() }}
          className="absolute"
          style={{ left: Math.random() * 100 + "%", top: "0px" }}
        >
          <div
            style={{
              width: 8 + Math.random() * 8,
              height: 8 + Math.random() * 8,
              borderRadius: "50%",
              background: confettiColors[i % confettiColors.length],
              opacity: 0.8
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

const QuizApp: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (idx: number) => {
    if (answers[current] !== undefined) return;
    const newAnswers = [...answers];
    newAnswers[current] = idx;
    setAnswers(newAnswers);
  };

  const next = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent(current + 1);
    } else {
      setShowResults(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setAnswers([]);
    setShowResults(false);
  };

  const score = answers.filter((a, i) => a === quizQuestions[i].correct).length;
  const passed = score / quizQuestions.length >= 0.8;

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <Confetti show={showResults && passed} />
      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-xl p-6 shadow-lg"
          >
            <div className="mb-4 flex items-center gap-3">
              <Sparkles className="text-purple-400 w-6 h-6" />
              <h2 className="text-xl font-bold">Kiểm tra hiểu biết của bạn</h2>
            </div>
            <div className="mb-2 text-base font-semibold text-blue-400">
              Câu {current + 1} / {quizQuestions.length}
            </div>
            <div className="mb-4 text-lg font-bold text-white">
              {quizQuestions[current].question}
            </div>
            <div className="grid gap-3 mb-6">
              {quizQuestions[current].options.map((opt, idx) => {
                const selected = answers[current] === idx;
                const correct = quizQuestions[current].correct === idx;
                return (
                  <button
                    key={idx}
                    disabled={answers[current] !== undefined}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-all
                      ${selected ? (correct ? "bg-green-600/80 border-green-400 text-white" : "bg-red-600/80 border-red-400 text-white") : "bg-gray-800/60 border-gray-700 text-gray-200 hover:bg-blue-900/40"}
                      ${answers[current] !== undefined ? "cursor-not-allowed" : "cursor-pointer"}
                    `}
                  >
                    <span className="font-medium">{opt}</span>
                  </button>
                );
              })}
            </div>
            {answers[current] !== undefined && (
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  {answers[current] === quizQuestions[current].correct ? (
                    <CheckCircle className="text-green-400 w-5 h-5" />
                  ) : (
                    <XCircle className="text-red-400 w-5 h-5" />
                  )}
                  <span className="text-sm text-gray-300">
                    {answers[current] === quizQuestions[current].correct ? "Chính xác!" : "Chưa đúng."}
                  </span>
                </div>
                <div className="mt-2 text-xs text-gray-400 italic">
                  {quizQuestions[current].explanation}
                </div>
              </div>
            )}
            <button
              onClick={next}
              disabled={answers[current] === undefined}
              className="w-full mt-2 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg transition-all"
            >
              {current < quizQuestions.length - 1 ? "Câu tiếp theo" : "Xem kết quả"}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-xl p-6 shadow-lg"
          >
            <div className="mb-4 flex items-center gap-3">
              <Sparkles className="text-yellow-400 w-6 h-6" />
              <h2 className="text-xl font-bold">Kết quả kiểm tra</h2>
            </div>
            <div className="mb-4 text-lg font-bold text-white">
              Bạn trả lời đúng <span className="text-blue-400">{score}</span> / {quizQuestions.length} câu hỏi
            </div>
            {passed ? (
              <div className="mb-4 text-green-400 font-semibold">🎉 Xuất sắc! Bạn đã vượt qua bài kiểm tra.</div>
            ) : (
              <div className="mb-4 text-red-400 font-semibold">Bạn cần ôn lại lý thuyết để hiểu sâu hơn.</div>
            )}
            <div className="mb-6">
              {quizQuestions.map((q, i) => (
                <div key={q.id} className="mb-4 p-3 rounded-lg bg-gray-800/60">
                  <div className="font-bold text-white mb-1">Câu {i + 1}: {q.question}</div>
                  <div className="flex items-center gap-2 mb-1">
                    {answers[i] === q.correct ? (
                      <CheckCircle className="text-green-400 w-4 h-4" />
                    ) : (
                      <XCircle className="text-red-400 w-4 h-4" />
                    )}
                    <span className="text-sm text-gray-300">
                      Đáp án của bạn: <span className="font-semibold">{q.options[answers[i]] ?? "(chưa chọn)"}</span>
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 italic">{q.explanation}</div>
                </div>
              ))}
            </div>
            <button
              onClick={restart}
              className="w-full py-3 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-bold text-lg transition-all"
            >
              Làm lại bài kiểm tra
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuizApp;
