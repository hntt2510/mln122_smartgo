import { motion } from "framer-motion";
import { ThumbsUp, ThumbsDown, Building, Zap, Users, TrendingUp, Globe, XCircle, DollarSign, Shield, AlertCircle, Search, FileText, Gavel, Target, ArrowRight, Scale as ScaleIcon, Rocket, CheckCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const ImpactAssessment = () => {
  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Đánh giá & Gợi mở</h2>
          <p className="text-xl text-muted-foreground">Tác động kinh tế - xã hội và vai trò điều tiết của Nhà nước</p>
        </motion.div>

        <Tabs defaultValue="positive" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="positive" className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4" /> Tích cực
            </TabsTrigger>
            <TabsTrigger value="negative" className="flex items-center gap-2">
              <ThumbsDown className="w-4 h-4" /> Tiêu cực
            </TabsTrigger>
            <TabsTrigger value="government" className="flex items-center gap-2">
              <Building className="w-4 h-4" /> Vai trò Nhà nước
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: TÍCH CỰC */}
          <TabsContent value="positive">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Zap,
                  title: "Thúc đẩy đổi mới công nghệ",
                  content: "SmartGo đầu tư mạnh vào AI, machine learning, tạo động lực cho các startup công nghệ khác phát triển.",
                  tags: ["AI/ML", "Big Data", "IoT"],
                  color: "green",
                },
                {
                  icon: Users,
                  title: "Tạo việc làm và cơ hội thu nhập",
                  content: "Hơn 500,000 tài xế và đối tác được kết nối, tăng thu nhập cho người lao động tự do.",
                  stats: [
                    { label: "Tài xế", value: "450K+" },
                    { label: "Đối tác kinh doanh", value: "50K+" },
                  ],
                  color: "green",
                },
                {
                  icon: TrendingUp,
                  title: "Nâng cao năng suất kinh tế",
                  content: "Tối ưu hóa giao thông đô thị, giảm thời gian di chuyển trung bình 25%, tăng hiệu quả sử dụng tài nguyên.",
                  progress: 75,
                  color: "green",
                },
                {
                  icon: Globe,
                  title: "Thu hút đầu tư nước ngoài",
                  content: "Khẳng định vị thế startup Việt Nam, thu hút vốn FDI vào lĩnh vực công nghệ số.",
                  highlight: "$250M+",
                  highlightLabel: "Tổng vốn đầu tư thu hút",
                  color: "green",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="glass h-full">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 bg-${item.color}-500/20 rounded-full flex items-center justify-center`}>
                            <Icon className={`text-${item.color}-400`} />
                          </div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{item.content}</p>
                        {item.tags && (
                          <div className="flex gap-2 flex-wrap">
                            {item.tags.map((tag, i) => (
                              <Badge key={i} variant="outline">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {item.stats && (
                          <div className="space-y-2">
                            {item.stats.map((stat, i) => (
                              <div key={i} className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{stat.label}</span>
                                <span className="font-bold text-green-400">{stat.value}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {item.progress !== undefined && (
                          <>
                            <Progress value={item.progress} className="h-2 mb-2" />
                            <p className="text-xs text-muted-foreground">
                              Mức độ hài lòng người dùng: {item.progress}%
                            </p>
                          </>
                        )}
                        {item.highlight && (
                          <div className="mt-4">
                            <div className="text-2xl font-bold text-green-400">{item.highlight}</div>
                            <p className="text-sm text-muted-foreground">{item.highlightLabel}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {/* TAB 2: TIÊU CỰC */}
          <TabsContent value="negative">
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Lưu ý</AlertTitle>
              <AlertDescription>
                Xu hướng độc quyền cần được giám sát và điều tiết để tránh những tác động tiêu cực đến nền kinh tế.
              </AlertDescription>
            </Alert>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: XCircle,
                  title: "Giảm cạnh tranh lành mạnh",
                  content: "Vị thế độc quyền khiến các doanh nghiệp nhỏ khó cạnh tranh, nhiều startup phải đóng cửa hoặc bị thâu tóm.",
                  stats: [
                    { label: "Startup đóng cửa (2022-2023)", value: 32 },
                    { label: "Startup bị mua lại", value: 15 },
                  ],
                },
                {
                  icon: DollarSign,
                  title: "Lạm dụng giá cả",
                  content: "Khi đạt vị thế độc quyền, có nguy cơ tăng giá dịch vụ, giảm chất lượng mà người dùng khó có lựa chọn thay thế.",
                  alert: "Giá cước trung bình tăng 18% sau khi đạt 70% thị phần",
                },
                {
                  icon: Shield,
                  title: "Rủi ro dữ liệu và quyền riêng tư",
                  content: "Tập trung lượng lớn dữ liệu người dùng, tạo rủi ro về bảo mật và khả năng lạm dụng thông tin cá nhân.",
                  tags: ["Vị trí", "Thanh toán", "Hành vi"],
                },
                {
                  icon: AlertCircle,
                  title: "Phụ thuộc vào nước ngoài",
                  content: "80% vốn từ FDI tạo rủi ro về độc lập kinh tế, quyết định chiến lược có thể bị ảnh hưởng bởi nhà đầu tư nước ngoài.",
                  progress: 80,
                  progressLabel: "Vốn nước ngoài",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="glass border-red-500/20">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                            <Icon className="text-red-400" />
                          </div>
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{item.content}</p>
                        {item.stats && (
                          <div className="bg-card p-4 rounded-lg space-y-2">
                            {item.stats.map((stat, i) => (
                              <div key={i} className="flex justify-between">
                                <span className="text-sm">{stat.label}</span>
                                <span className="text-red-400 font-bold">{stat.value}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {item.alert && (
                          <Alert>
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription className="text-sm">{item.alert}</AlertDescription>
                          </Alert>
                        )}
                        {item.tags && (
                          <div className="flex gap-2">
                            {item.tags.map((tag, i) => (
                              <Badge key={i} variant="outline" className="text-red-400">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        {item.progress !== undefined && (
                          <>
                            <div className="flex justify-between text-sm mb-2">
                              <span>{item.progressLabel}</span>
                              <span className="font-bold text-red-400">{item.progress}%</span>
                            </div>
                            <Progress value={item.progress} className="h-2 bg-red-900" />
                          </>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {/* TAB 3: VAI TRÒ NHÀ NƯỚC */}
          <TabsContent value="government">
            <div className="space-y-8">
              {/* Flowchart */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <ArrowRight className="text-primary" />
                    Khung chính sách điều tiết độc quyền
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
                    {[
                      { icon: Search, title: "1. Giám sát", desc: "Theo dõi thị phần, hành vi", color: "blue" },
                      { icon: FileText, title: "2. Quy định", desc: "Luật cạnh tranh, bảo vệ người dùng", color: "purple" },
                      { icon: Gavel, title: "3. Xử phạt", desc: "Chế tài lạm dụng vị thế", color: "orange" },
                      { icon: Target, title: "4. Khuyến khích", desc: "Hỗ trợ DN nhỏ", color: "green" },
                    ].map((step, idx) => {
                      const Icon = step.icon;
                      const colors: Record<string, string> = {
                        blue: "bg-blue-500/20 text-blue-400",
                        purple: "bg-purple-500/20 text-purple-400",
                        orange: "bg-orange-500/20 text-orange-400",
                        green: "bg-green-500/20 text-green-400",
                      };
                      return (
                        <>
                          <div key={idx} className="text-center">
                            <div className={`w-16 h-16 ${colors[step.color]} rounded-full flex items-center justify-center mx-auto mb-3`}>
                              <Icon />
                            </div>
                            <p className="font-semibold mb-1">{step.title}</p>
                            <p className="text-xs text-muted-foreground">{step.desc}</p>
                          </div>
                          {idx < 3 && (
                            <div className="hidden md:flex justify-center">
                              <ArrowRight className="text-muted-foreground" />
                            </div>
                          )}
                        </>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Policy Recommendations */}
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: ScaleIcon,
                    title: "Pháp lý",
                    color: "blue",
                    items: [
                      "Hoàn thiện Luật Cạnh tranh 2018",
                      "Quy định ngưỡng độc quyền trong kinh tế số",
                      "Tăng cường xử phạt lạm dụng vị thế",
                    ],
                  },
                  {
                    icon: Shield,
                    title: "Bảo vệ người tiêu dùng",
                    color: "purple",
                    items: [
                      "Kiểm soát giá dịch vụ công nghệ",
                      "Bảo vệ dữ liệu cá nhân theo GDPR",
                      "Quyền chọn lựa và chuyển đổi dịch vụ",
                    ],
                  },
                  {
                    icon: Rocket,
                    title: "Hỗ trợ cạnh tranh",
                    color: "orange",
                    items: [
                      "Quỹ hỗ trợ startup công nghệ nhỏ",
                      "Thúc đẩy mô hình hợp tác xã số",
                      "Khuyến khích đổi mới công nghệ",
                    ],
                  },
                ].map((policy, idx) => {
                  const Icon = policy.icon;
                  const colors: Record<string, string> = {
                    blue: "text-blue-400",
                    purple: "text-purple-400",
                    orange: "text-orange-400",
                  };
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="glass h-full">
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Icon className={colors[policy.color]} />
                            {policy.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2 text-sm">
                            {policy.items.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>

              {/* Legal Timeline */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="text-primary" />
                    Timeline các văn bản pháp lý liên quan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { year: "2018", doc: "Luật Cạnh tranh số 23/2018/QH14", status: "Hiệu lực" },
                      { year: "2020", doc: "Nghị định 15/2020/NĐ-CP về kinh doanh vận tải", status: "Hiệu lực" },
                      { year: "2021", doc: "Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân", status: "Hiệu lực" },
                      { year: "2024", doc: "Dự thảo sửa đổi Luật Cạnh tranh (kinh tế số)", status: "Đang soạn thảo" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <Badge variant={item.status === "Hiệu lực" ? "default" : "outline"}>{item.year}</Badge>
                        <div className="flex-1">
                          <p className="font-medium">{item.doc}</p>
                          <p className="text-xs text-muted-foreground">{item.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ImpactAssessment;
