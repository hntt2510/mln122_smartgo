import { motion } from "framer-motion";
import { useState } from "react";
import { Factory, Building2, Globe, Network, MapPin, ChevronRight, InfoIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const features = [
  {
    id: 1,
    icon: Factory,
    title: "Tập trung sản xuất và tư bản",
    theory: "Sản xuất tập trung vào số ít doanh nghiệp lớn, chiếm ưu thế thị trường thông qua quy mô kinh tế.",
    smartgoExample: "SmartGo tập trung 70% thị phần vận tải đô thị, là nền tảng độc quyền về công nghệ AI.",
    relevanceScore: 90,
    color: "blue",
    details: {
      characteristics: [
        "Quy mô sản xuất lớn tạo lợi thế chi phí",
        "Hệ thống phân phối rộng khắp",
        "Công nghệ độc quyền (thuật toán AI)"
      ],
      quote: "Độc quyền nảy sinh từ tập trung sản xuất ở giai đoạn phát triển cao của nó. - V.I. Lênin"
    }
  },
  {
    id: 2,
    icon: Building2,
    title: "Hình thành tư bản tài chính",
    theory: "Sự kết hợp giữa tư bản ngân hàng và công nghiệp, tạo thành tư bản tài chính mạnh mẽ.",
    smartgoExample: "SmartPay (ví điện tử) + Dịch vụ vận tải tạo hệ sinh thái khép kín, kiểm soát cả luồng tiền.",
    relevanceScore: 75,
    color: "green",
    details: {
      characteristics: [
        "Tích hợp dịch vụ tài chính trong nền tảng",
        "Kiểm soát luồng thanh toán",
        "Dữ liệu tài chính người dùng"
      ],
      quote: "Tư bản tài chính là sự thống nhất giữa tư bản ngân hàng và công nghiệp. - V.I. Lênin"
    }
  },
  {
    id: 3,
    icon: Globe,
    title: "Xuất khẩu tư bản",
    theory: "Xuất khẩu tư bản quan trọng hơn xuất khẩu hàng hóa, mở rộng ảnh hưởng ra thị trường quốc tế.",
    smartgoExample: "Thu hút FDI từ Singapore, Nhật, Hàn Quốc. Chuẩn bị mở rộng sang Lào, Campuchia.",
    relevanceScore: 65,
    color: "purple",
    details: {
      characteristics: [
        "Vốn đầu tư nước ngoài (FDI) 80%",
        "Kế hoạch mở rộng khu vực ASEAN",
        "Chuyển giao công nghệ"
      ],
      quote: "Xuất khẩu tư bản là một trong những đặc điểm quan trọng nhất của chủ nghĩa tư bản hiện đại. - V.I. Lênin"
    }
  },
  {
    id: 4,
    icon: Network,
    title: "Liên minh độc quyền quốc tế",
    theory: "Hình thành các tập đoàn đa quốc gia, chia sẻ thị trường và công nghệ.",
    smartgoExample: "Hợp tác chiến lược với Grab, Gojek khu vực. Thỏa thuận không cạnh tranh trực tiếp.",
    relevanceScore: 55,
    color: "orange",
    details: {
      characteristics: [
        "Liên minh chiến lược khu vực",
        "Chia sẻ công nghệ và dữ liệu",
        "Thỏa thuận phân chia thị trường"
      ],
      quote: "Các liên minh độc quyền chia nhau thế giới. - V.I. Lênin"
    }
  },
  {
    id: 5,
    icon: MapPin,
    title: "Phân chia thị trường",
    theory: "Các cường quốc phân chia thị trường thế giới, giới hạn cạnh tranh.",
    smartgoExample: "Chiếm ưu thế tại Việt Nam, mở rộng Đông Nam Á, tránh đối đầu trực tiếp với Uber/Didi.",
    relevanceScore: 70,
    color: "red",
    details: {
      characteristics: [
        "Thống trị thị trường Việt Nam (70%)",
        "Chiến lược mở rộng có chọn lọc",
        "Tránh cạnh tranh với ông lớn toàn cầu"
      ],
      quote: "Phân chia thế giới giữa các tập đoàn độc quyền là đặc trưng của thời đại chủ nghĩa đế quốc. - V.I. Lênin"
    }
  },
];

const colorClasses: Record<string, { bg: string; text: string; progress: string }> = {
  blue: { bg: "bg-blue-500/20", text: "text-blue-400", progress: "bg-blue-500" },
  green: { bg: "bg-green-500/20", text: "text-green-400", progress: "bg-green-500" },
  purple: { bg: "bg-purple-500/20", text: "text-purple-400", progress: "bg-purple-500" },
  orange: { bg: "bg-orange-500/20", text: "text-orange-400", progress: "bg-orange-500" },
  red: { bg: "bg-red-500/20", text: "text-red-400", progress: "bg-red-500" },
};

const MonopolyFeatures = () => {
  const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            5 đặc điểm kinh tế của độc quyền theo{" "}
            <span className="text-secondary">V.I. Lênin</span>
          </h2>
          <p className="text-xl text-muted-foreground">Từ lý thuyết đến thực tiễn SmartGo</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const colors = colorClasses[feature.color];
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="glass h-full group hover:scale-105 hover:border-primary/50 transition-all cursor-pointer">
                  <CardContent className="p-6">
                    <div className="relative mb-4">
                      <div className={`w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center mb-4`}>
                        <Icon className={`w-8 h-8 ${colors.text}`} />
                      </div>
                      <Badge className="absolute top-0 right-0">#{feature.id}</Badge>
                    </div>

                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{feature.theory}</p>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span>Mức độ liên quan</span>
                        <span className={`font-bold ${colors.text}`}>{feature.relevanceScore}%</span>
                      </div>
                      <Progress value={feature.relevanceScore} className="h-2" />
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          className="w-full justify-between"
                          onClick={() => setSelectedFeature(feature)}
                        >
                          Xem chi tiết
                          <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl flex items-center gap-3">
                            <Icon className={colors.text} />
                            {feature.title}
                          </DialogTitle>
                        </DialogHeader>

                        <Tabs defaultValue="theory" className="mt-4">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="theory">📚 Lý thuyết</TabsTrigger>
                            <TabsTrigger value="smartgo">🚀 SmartGo</TabsTrigger>
                            <TabsTrigger value="compare">⚖️ So sánh</TabsTrigger>
                          </TabsList>

                          <TabsContent value="theory" className="space-y-4">
                            <div className="prose prose-invert max-w-none">
                              <h4 className="text-lg font-semibold">Định nghĩa:</h4>
                              <p className="text-muted-foreground">{feature.theory}</p>

                              <h4 className="text-lg font-semibold mt-4">Đặc điểm:</h4>
                              <ul className="space-y-2">
                                {feature.details.characteristics.map((char, i) => (
                                  <li key={i} className="text-muted-foreground">{char}</li>
                                ))}
                              </ul>

                              <blockquote className="border-l-4 border-secondary pl-4 italic mt-4">
                                {feature.details.quote}
                              </blockquote>
                            </div>
                          </TabsContent>

                          <TabsContent value="smartgo">
                            <Alert>
                              <InfoIcon className="h-4 w-4" />
                              <AlertTitle>Ứng dụng thực tế</AlertTitle>
                              <AlertDescription>{feature.smartgoExample}</AlertDescription>
                            </Alert>

                            <div className="mt-6 p-6 bg-card rounded-lg">
                              <h4 className="font-semibold mb-4">Mức độ phù hợp với lý thuyết</h4>
                              <Progress value={feature.relevanceScore} className="h-3 mb-2" />
                              <p className="text-sm text-muted-foreground">
                                {feature.relevanceScore}% - {
                                  feature.relevanceScore >= 80 ? "Rất phù hợp" :
                                  feature.relevanceScore >= 60 ? "Phù hợp" :
                                  "Phù hợp một phần"
                                }
                              </p>
                            </div>
                          </TabsContent>

                          <TabsContent value="compare">
                            <div className="overflow-x-auto">
                              <table className="w-full border-collapse">
                                <thead>
                                  <tr className="border-b border-border">
                                    <th className="text-left p-3">Tiêu chí</th>
                                    <th className="text-left p-3">Lý thuyết Lênin</th>
                                    <th className="text-left p-3">SmartGo</th>
                                    <th className="text-center p-3">Đánh giá</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="border-b border-border">
                                    <td className="p-3 font-semibold">Quy mô</td>
                                    <td className="p-3 text-sm">Tập đoàn lớn</td>
                                    <td className="p-3 text-sm">70% thị phần</td>
                                    <td className="p-3 text-center">
                                      <Badge variant="default" className="bg-green-500/20 text-green-400">✓</Badge>
                                    </td>
                                  </tr>
                                  <tr className="border-b border-border">
                                    <td className="p-3 font-semibold">Công nghệ</td>
                                    <td className="p-3 text-sm">Hiện đại hóa</td>
                                    <td className="p-3 text-sm">AI độc quyền</td>
                                    <td className="p-3 text-center">
                                      <Badge variant="default" className="bg-green-500/20 text-green-400">✓</Badge>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="p-3 font-semibold">Ảnh hưởng</td>
                                    <td className="p-3 text-sm">Toàn cầu</td>
                                    <td className="p-3 text-sm">Khu vực</td>
                                    <td className="p-3 text-center">
                                      <Badge variant="outline">Một phần</Badge>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </TabsContent>
                        </Tabs>

                        <div className="mt-6 text-xs text-muted-foreground">
                          Nguồn: Giáo trình Kinh tế chính trị Mác - Lênin (2021), tr. 136-149
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MonopolyFeatures;
