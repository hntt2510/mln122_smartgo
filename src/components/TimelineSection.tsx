import { motion, AnimatePresence } from "framer-motion";
import { Rocket, DollarSign, CreditCard, TrendingUp, Crown, ChevronDown, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";

const timelineData = [
  {
    year: "2020",
    quarter: "Q3",
    title: "Thành lập công ty",
    description: "SmartGo ra đời với nền tảng AI đặt xe, giao hàng",
    icon: Rocket,
    color: "blue",
    details: {
      summary: "SmartGo được thành lập bởi đội ngũ 5 kỹ sư AI và chuyên gia logistics với tầm nhìn cách mạng hóa ngành giao thông đô thị tại Việt Nam.",
      achievements: [
        "Ra mắt ứng dụng đặt xe thông minh với AI định tuyến",
        "Thu hút 10,000 tài xế đăng ký trong tháng đầu tiên",
        "Phục vụ 50,000 chuyến xe trong quý đầu hoạt động",
        "Nhận giải thưởng 'Startup Công nghệ Xuất sắc 2020'"
      ],
      metrics: [
        { label: "Số tài xế", value: "10,000+" },
        { label: "Chuyến xe", value: "50,000" },
        { label: "Thành phố", value: "3" }
      ]
    }
  },
  {
    year: "2021",
    quarter: "Q1",
    title: "Vòng gọi vốn Series A",
    description: "Huy động được $10M từ các quỹ đầu tư nước ngoài",
    icon: DollarSign,
    color: "green",
    details: {
      summary: "Vòng gọi vốn thành công với sự tham gia của các quỹ đầu tư uy tín từ Singapore và Nhật Bản, đánh giá công ty ở mức $50M.",
      achievements: [
        "Huy động $10M từ 3 quỹ đầu tư hàng đầu châu Á",
        "Định giá công ty đạt $50M sau 6 tháng hoạt động",
        "Mở rộng đội ngũ từ 50 lên 200 nhân viên",
        "Triển khai thêm 7 thành phố lớn trên toàn quốc"
      ],
      metrics: [
        { label: "Vốn huy động", value: "$10M" },
        { label: "Định giá", value: "$50M" },
        { label: "Nhân viên", value: "200" }
      ]
    }
  },
  {
    year: "2021",
    quarter: "Q4",
    title: "Mở rộng dịch vụ",
    description: "Thêm thanh toán tích hợp, ví điện tử SmartPay",
    icon: CreditCard,
    color: "purple",
    details: {
      summary: "Ra mắt hệ sinh thái thanh toán toàn diện SmartPay, tích hợp ví điện tử và chương trình khách hàng thân thiết với điểm thưởng.",
      achievements: [
        "Triển khai ví điện tử SmartPay với 500,000 người dùng",
        "Tích hợp thanh toán tự động và cashback 5-10%",
        "Hợp tác với 1,000+ cửa hàng, nhà hàng đối tác",
        "Ra mắt chương trình SmartPoints với ưu đãi độc quyền"
      ],
      metrics: [
        { label: "Người dùng SmartPay", value: "500K" },
        { label: "Đối tác", value: "1,000+" },
        { label: "Giao dịch/ngày", value: "100K+" }
      ]
    }
  },
  {
    year: "2022",
    quarter: "Q2",
    title: "Chiếm lĩnh thị trường",
    description: "Đạt 50% thị phần trong lĩnh vực giao thông đô thị",
    icon: TrendingUp,
    color: "orange",
    details: {
      summary: "SmartGo trở thành nền tảng giao thông số 1 Việt Nam với 50% thị phần, vượt qua các đối thủ cạnh tranh lớn trong ngành.",
      achievements: [
        "Đạt 50% thị phần giao thông đô thị toàn quốc",
        "Phục vụ 5 triệu người dùng hoạt động hàng tháng",
        "Mở rộng sang dịch vụ giao hàng nhanh và food delivery",
        "Doanh thu đạt $100M, tăng trưởng 300% so với năm trước"
      ],
      metrics: [
        { label: "Thị phần", value: "50%" },
        { label: "Người dùng", value: "5M" },
        { label: "Doanh thu", value: "$100M" }
      ]
    }
  },
  {
    year: "2023",
    quarter: "Q1",
    title: "Vị thế độc tôn",
    description: "70% thị phần, thu hút đầu tư từ 5 quốc gia",
    icon: Crown,
    color: "yellow",
    details: {
      summary: "SmartGo củng cố vị thế dẫn đầu tuyệt đối với 70% thị phần, trở thành 'super app' với hệ sinh thái dịch vụ hoàn chỉnh.",
      achievements: [
        "Nâng thị phần lên 70%, vượt xa các đối thủ",
        "Hoàn thành vòng Series B: $50M từ 5 quốc gia",
        "Ra mắt SmartBank - dịch vụ tài chính số tích hợp",
        "Định giá công ty đạt $500M, chuẩn bị IPO"
      ],
      metrics: [
        { label: "Thị phần", value: "70%" },
        { label: "Định giá", value: "$500M" },
        { label: "Người dùng", value: "10M+" }
      ]
    }
  },
];

const colorClasses: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  blue: { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500", accent: "bg-blue-500" },
  green: { bg: "bg-green-500/20", text: "text-green-400", border: "border-green-500", accent: "bg-green-500" },
  purple: { bg: "bg-purple-500/20", text: "text-purple-400", border: "border-purple-500", accent: "bg-purple-500" },
  orange: { bg: "bg-orange-500/20", text: "text-orange-400", border: "border-orange-500", accent: "bg-orange-500" },
  yellow: { bg: "bg-yellow-500/20", text: "text-yellow-400", border: "border-yellow-500", accent: "bg-yellow-500" },
};

const TimelineSection = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="situation" className="py-20 px-4 bg-slate-950 min-h-screen">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Tình huống thực tế: <span className="text-blue-400">SmartGo</span>
          </h2>
          <p className="text-xl text-slate-400">Từ startup đến người dẫn đầu thị trường</p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-700" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const colors = colorClasses[item.color];
              const Icon = item.icon;
              const isExpanded = expandedIndex === idx;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className={`relative flex items-start ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <motion.div 
                    className={`absolute left-8 md:left-1/2 w-4 h-4 ${colors.accent} rounded-full -ml-2 z-10 ring-4 ring-slate-950`}
                    animate={isExpanded ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Content */}
                  <div className={`ml-20 md:ml-0 md:w-6/12 ${idx % 2 === 0 ? "md:mr-auto md:pr-20" : "md:ml-auto md:pl-20"}`}>
                    <Card 
                      className={`bg-slate-900/50 border-slate-800 border-l-4 ${colors.border} backdrop-blur-sm
                        hover:bg-slate-900/70 transition-all cursor-pointer ${isExpanded ? 'ring-2 ring-blue-500/50' : ''}`}
                      onClick={() => toggleExpand(idx)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`w-6 h-6 ${colors.text}`} />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-slate-500">{item.quarter} {item.year}</div>
                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                          </div>
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            {isExpanded ? (
                              <X className="w-5 h-5 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-slate-400" />
                            )}
                          </motion.div>
                        </div>
                        
                        <p className="text-slate-400 mb-3">{item.description}</p>

                        {/* Expanded Details */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-4 border-t border-slate-800 mt-4 space-y-4">
                                {/* Summary */}
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-300 mb-2">📋 Tổng quan</h4>
                                  <p className="text-sm text-slate-400 leading-relaxed">{item.details.summary}</p>
                                </div>

                                {/* Metrics */}
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-300 mb-3">📊 Chỉ số nổi bật</h4>
                                  <div className="grid grid-cols-3 gap-3">
                                    {item.details.metrics.map((metric, i) => (
                                      <div key={i} className={`${colors.bg} rounded-lg p-3 text-center border ${colors.border}`}>
                                        <div className={`text-lg font-bold ${colors.text}`}>{metric.value}</div>
                                        <div className="text-xs text-slate-400 mt-1">{metric.label}</div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Achievements */}
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-300 mb-2">🏆 Thành tựu chính</h4>
                                  <ul className="space-y-2">
                                    {item.details.achievements.map((achievement, i) => (
                                      <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-start gap-2 text-sm text-slate-400"
                                      >
                                        <span className={`${colors.text} mt-0.5`}>•</span>
                                        <span>{achievement}</span>
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Instruction hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-slate-500 text-sm"
        >
          💡 Click vào bất kỳ card nào để xem thông tin chi tiết
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;