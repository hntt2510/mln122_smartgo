import { motion } from "framer-motion";
import { Rocket, DollarSign, CreditCard, TrendingUp, Crown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const timelineData = [
  {
    year: "2020",
    quarter: "Q3",
    title: "Thành lập công ty",
    description: "SmartGo ra đời với nền tảng AI đặt xe, giao hàng",
    icon: Rocket,
    color: "blue",
  },
  {
    year: "2021",
    quarter: "Q1",
    title: "Vòng gọi vốn Series A",
    description: "Huy động được $10M từ các quỹ đầu tư nước ngoài",
    icon: DollarSign,
    color: "green",
  },
  {
    year: "2021",
    quarter: "Q4",
    title: "Mở rộng dịch vụ",
    description: "Thêm thanh toán tích hợp, ví điện tử SmartPay",
    icon: CreditCard,
    color: "purple",
  },
  {
    year: "2022",
    quarter: "Q2",
    title: "Chiếm lĩnh thị trường",
    description: "Đạt 50% thị phần trong lĩnh vực giao thông đô thị",
    icon: TrendingUp,
    color: "orange",
  },
  {
    year: "2023",
    quarter: "Q1",
    title: "Vị thế độc tôn",
    description: "70% thị phần, thu hút đầu tư từ 5 quốc gia",
    icon: Crown,
    color: "yellow",
  },
];

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  blue: { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500" },
  green: { bg: "bg-green-500/20", text: "text-green-400", border: "border-green-500" },
  purple: { bg: "bg-purple-500/20", text: "text-purple-400", border: "border-purple-500" },
  orange: { bg: "bg-orange-500/20", text: "text-orange-400", border: "border-orange-500" },
  yellow: { bg: "bg-yellow-500/20", text: "text-yellow-400", border: "border-yellow-500" },
};

const TimelineSection = () => {
  return (
    <section id="situation" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Tình huống thực tế: <span className="text-primary">SmartGo</span>
          </h2>
          <p className="text-xl text-muted-foreground">Từ startup đến người dẫn đầu thị trường</p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const colors = colorClasses[item.color];
              const Icon = item.icon;
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className={`relative flex items-center ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full -ml-2 z-10" />

                  {/* Content */}
                  <Card className={`ml-20 md:ml-0 md:w-5/12 ${idx % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"} 
                    glass border-l-4 ${colors.border} hover:translate-x-2 transition-transform cursor-pointer`}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center`}>
                          <Icon className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">{item.quarter} {item.year}</div>
                          <h3 className="text-xl font-bold">{item.title}</h3>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
