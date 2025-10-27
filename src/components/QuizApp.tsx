import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Sparkles } from "lucide-react";

const quizQuestions = [
  {
    id: 1,
    question: "Theo C. Mác, tích lũy tư bản là gì?",
    options: [
      "Tăng lương công nhân để kích thích tiêu dùng",
      "Chuyển hóa một phần giá trị thặng dư thành tư bản bổ sung để mở rộng sản xuất",
      "Sản xuất nhỏ tự cấp tự túc, không hướng tới thị trường",
      "Tiêu dùng xa xỉ của nhà tư bản"
    ],
    correct: 1,
    explanation:
      "Tích lũy tư bản là quá trình biến một phần m (giá trị thặng dư) thành tư bản mới nhằm mở rộng tái sản xuất."
  },
  {
    id: 2,
    question: "Trong cạnh tranh tư bản chủ nghĩa, 'tập trung tư bản' là gì?",
    options: [
      "Một doanh nghiệp tăng vốn do tái đầu tư lợi nhuận của chính mình",
      "Nhiều tư bản nhỏ sáp nhập hoặc bị thôn tính thành tư bản lớn hơn",
      "Nhà nước phát hành thêm tiền vào lưu thông",
      "Doanh nghiệp mở rộng xuất khẩu hàng hóa"
    ],
    correct: 1,
    explanation:
      "Tập trung tư bản là quá trình hợp nhất các tư bản sẵn có thông qua sáp nhập/thôn tính; khác với tích tụ (tăng vốn của chính doanh nghiệp)."
  },
  {
    id: 3,
    question: "Khi năng suất lao động xã hội tăng, lượng giá trị của 1 đơn vị hàng hóa sẽ:",
    options: [
      "Tăng vì dùng nhiều máy móc hơn",
      "Không đổi vì giá cả do thị trường quyết định",
      "Giảm do thời gian lao động xã hội cần thiết giảm",
      "Tăng vì tiền lương danh nghĩa cao hơn"
    ],
    correct: 2,
    explanation:
      "Theo Mác, lượng giá trị ∝ thời gian LĐXH cần thiết. Năng suất ↑ ⇒ thời gian cần thiết ↓ ⇒ giá trị đơn vị hàng hóa ↓."
  },
  {
    id: 4,
    question: "Hình thức độc quyền nào hợp nhất hoàn toàn về vốn, sản xuất và tiêu thụ?",
    options: [
      "Cácten (Cartel)",
      "Tơ-rớt (Trust)",
      "Xanh-đi-ca (Syndicate)",
      "Liên minh tạm thời (Consortium)"
    ],
    correct: 1,
    explanation:
      "Trust (Tơ-rớt) là mức hợp nhất cao: các doanh nghiệp trở thành một công ty thống nhất về vốn, sản xuất và tiêu thụ."
  },
  {
    id: 5,
    question: "Đặc điểm NÀO sau đây KHÔNG thuộc 5 đặc điểm kinh tế cơ bản theo Lênin?",
    options: [
      "Xuất khẩu lao động phổ thông thay vì xuất khẩu tư bản",
      "Sự ra đời của tư bản tài chính và đầu sỏ tài chính",
      "Xuất khẩu tư bản",
      "Liên minh độc quyền quốc tế phân chia thị trường"
    ],
    correct: 0,
    explanation:
      "Lênin nêu: (1) tập trung/độc quyền; (2) tư bản tài chính; (3) xuất khẩu tư bản; (4) liên minh độc quyền quốc tế; (5) phân chia thế giới. 'Xuất khẩu lao động phổ thông' không phải đặc điểm cốt lõi."
  },
  {
    id: 6,
    question: "Trong tình huống SmartGo chiếm 70% thị phần, dấu hiệu nào cho thấy sức mạnh độc quyền?",
    options: [
      "Tự do hóa toàn bộ thị trường cho mọi đối thủ",
      "Khả năng ấn định mức chiết khấu cao với đối tác nhỏ và điều kiện tiếp cận khách hàng",
      "Giảm chi phí xã hội trong mọi ngành một cách tự động",
      "Tạo cạnh tranh hoàn hảo giữa vô số doanh nghiệp nhỏ"
    ],
    correct: 1,
    explanation:
      "Thị phần áp đảo cho phép nền tảng đặt điều kiện bất lợi (chiết khấu, thứ hạng tìm kiếm…), biểu hiện năng lực chi phối điển hình của độc quyền."
  },
  {
    id: 7,
    question: "Tỷ suất giá trị thặng dư (m') được xác định theo công thức nào?",
    options: [
      "m' = (v / m) × 100%",
      "m' = (m / v) × 100%",
      "m' = (m / (c + v)) × 100%",
      "m' = (c / (v + m)) × 100%"
    ],
    correct: 1,
    explanation:
      "Tỷ suất giá trị thặng dư m' = m/v × 100%, phản ánh mức độ bóc lột lao động sống."
  },
  {
    id: 8,
    question: "Giá trị thặng dư TUYỆT ĐỐI được tạo ra chủ yếu bằng cách:",
    options: [
      "Nâng cao năng suất để rút ngắn thời gian tất yếu",
      "Kéo dài ngày lao động khi thời gian tất yếu không đổi",
      "Tăng lương danh nghĩa cho công nhân",
      "Giảm tư bản bất biến (c) trong sản xuất"
    ],
    correct: 1,
    explanation:
      "Thặng dư tuyệt đối: kéo dài thời gian lao động vượt trên thời gian tất yếu, còn tổng ngày lao động dài hơn."
  },
  {
    id: 9,
    question: "Theo Lênin, 'tư bản tài chính' là sự kết hợp giữa:",
    options: [
      "Tư bản thương nghiệp và tư bản địa tô",
      "Tư bản ngân hàng và tư bản công nghiệp",
      "Tư bản nhà nước và tư bản thương nghiệp",
      "Tư bản bất động sản và tư bản thương nghiệp"
    ],
    correct: 1,
    explanation:
      "Tư bản tài chính = sự dung hợp của tư bản ngân hàng và tư bản công nghiệp; quyền lực nằm trong tay đầu sỏ tài chính."
  },
  {
    id: 10,
    question: "Trong mô hình 'độc quyền nhà nước tư bản chủ nghĩa', vai trò của Nhà nước chủ yếu là:",
    options: [
      "Trung lập tuyệt đối, không can thiệp kinh tế",
      "Liên minh với tư bản độc quyền để điều tiết theo lợi ích của các tập đoàn lớn",
      "Quốc hữu hóa toàn bộ tư liệu sản xuất",
      "Chỉ hỗ trợ doanh nghiệp nhỏ và loại bỏ doanh nghiệp lớn"
    ],
    correct: 1,
    explanation:
      "Theo Lênin, độc quyền nhà nước TBCN là sự dung hợp lợi ích giữa Nhà nước tư sản và tư bản độc quyền, nhằm duy trì sức mạnh và mở rộng ảnh hưởng."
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
                <div className="mt-2 text-s text-gray-400 italic">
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
