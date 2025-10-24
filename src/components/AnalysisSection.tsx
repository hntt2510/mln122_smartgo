import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Sunrise, ShieldAlert, Users, Cpu, Grid, DollarSign, TrendingDown, Scale, BarChart, Award, Swords, Activity, Bug } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from "recharts";

const swotData = {
  strengths: {
    title: "Điểm mạnh (Strengths)",
    icon: TrendingUp,
    color: "green",
    items: [
      { text: "Công nghệ AI tiên tiến", detail: "Thuật toán tối ưu lộ trình, giảm 30% thời gian chờ", icon: Cpu },
      { text: "Thị phần áp đảo (70%)", detail: "Số lượng tài xế và người dùng lớn nhất thị trường", icon: Users },
      { text: "Đa dạng hóa dịch vụ", detail: "Vận tải, giao hàng, thanh toán, tài chính", icon: Grid },
    ],
  },
  weaknesses: {
    title: "Điểm yếu (Weaknesses)",
    icon: AlertTriangle,
    color: "yellow",
    items: [
      { text: "Phụ thuộc vốn nước ngoài", detail: "80% vốn từ FDI, rủi ro khi rút vốn", icon: DollarSign },
      { text: "Chưa có lợi nhuận bền vững", detail: "Đốt tiền để mở rộng thị phần", icon: TrendingDown },
      { text: "Áp lực pháp lý", detail: "Quy định về taxi công nghệ, bảo vệ dữ liệu", icon: Scale },
    ],
  },
  opportunities: {
    title: "Cơ hội (Opportunities)",
    icon: Sunrise,
    color: "blue",
    items: [
      { text: "Thị trường mở rộng", detail: "Đô thị hóa nhanh, nhu cầu vận chuyển tăng", icon: BarChart },
      { text: "Chính sách hỗ trợ", detail: "Chính phủ khuyến khích chuyển đổi số", icon: Award },
      { text: "Mở rộng khu vực", detail: "Tiềm năng tại Lào, Campuchia, Myanmar", icon: Grid },
    ],
  },
  threats: {
    title: "Thách thức (Threats)",
    icon: ShieldAlert,
    color: "red",
    items: [
      { text: "Cạnh tranh từ tập đoàn lớn", detail: "Grab, Gojek có nguồn lực hùng hậu", icon: Swords },
      { text: "Biến động kinh tế", detail: "Suy thoái, lạm phát ảnh hưởng chi tiêu", icon: Activity },
      { text: "Rủi ro công nghệ", detail: "Bảo mật dữ liệu, sự cố hệ thống", icon: Bug },
    ],
  },
};

const radarData = [
  { metric: "Tập trung tư bản", theory: 100, smartgo: 90 },
  { metric: "Vị thế thị trường", theory: 100, smartgo: 85 },
  { metric: "Khả năng cạnh tranh", theory: 80, smartgo: 95 },
  { metric: "Ảnh hưởng kinh tế", theory: 100, smartgo: 70 },
  { metric: "Vai trò công nghệ", theory: 60, smartgo: 100 },
];

const colorBorders: Record<string, string> = {
  green: "border-green-500/20 hover:border-green-500/50",
  yellow: "border-yellow-500/20 hover:border-yellow-500/50",
  blue: "border-blue-500/20 hover:border-blue-500/50",
  red: "border-red-500/20 hover:border-red-500/50",
};

const colorBg: Record<string, string> = {
  green: "bg-green-500/20",
  yellow: "bg-yellow-500/20",
  blue: "bg-blue-500/20",
  red: "bg-red-500/20",
};

const colorText: Record<string, string> = {
  green: "text-green-400",
  yellow: "text-yellow-400",
  blue: "text-blue-400",
  red: "text-red-400",
};

const AnalysisSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Phân tích chuyên sâu</h2>
          <p className="text-xl text-muted-foreground">SWOT Analysis & So sánh lý thuyết - thực tiễn</p>
        </motion.div>

        {/* SWOT Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {Object.values(swotData).map((quadrant, idx) => {
            const Icon = quadrant.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className={`glass border-2 ${colorBorders[quadrant.color]} h-full`}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${colorBg[quadrant.color]} rounded-lg flex items-center justify-center`}>
                        <Icon className={`${colorText[quadrant.color]}`} />
                      </div>
                      <span>{quadrant.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {quadrant.items.map((item, itemIdx) => {
                        const ItemIcon = item.icon;
                        return (
                          <Collapsible key={itemIdx}>
                            <CollapsibleTrigger className="flex items-start gap-3 w-full text-left hover:bg-card/50 p-3 rounded-lg transition-colors group">
                              <ItemIcon className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <div className="flex-1">
                                <p className="font-medium">{item.text}</p>
                              </div>
                              <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-11 pt-2">
                              <p className="text-sm text-muted-foreground">{item.detail}</p>
                            </CollapsibleContent>
                          </Collapsible>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-2xl text-center">So sánh Lý thuyết Lênin vs SmartGo Thực tế</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#374151" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: "#9ca3af", fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#9ca3af" }} />
                  <Radar
                    name="Lý thuyết Lênin"
                    dataKey="theory"
                    stroke="#dc2626"
                    fill="#dc2626"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="SmartGo thực tế"
                    dataKey="smartgo"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.3}
                  />
                  <Legend />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <div className="mt-6 p-4 bg-primary/10 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">
                  SmartGo thể hiện <span className="font-bold text-primary">mức độ phù hợp cao</span> với lý thuyết độc quyền của Lênin,
                  đặc biệt về vai trò công nghệ và khả năng cạnh tranh.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default AnalysisSection;
