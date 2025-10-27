import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Crown, Scale, Sparkles, BookOpen, Book, Library, FileBarChart, ExternalLink, FileText, Newspaper, Bot } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ConclusionSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl space-y-12">
        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="glass bg-gradient-to-br from-primary/10 to-purple-900/20 border-2 border-primary/30">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-3">
                <Lightbulb className="text-yellow-400" />
                Kết luận
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="prose prose-invert max-w-none">
                <p className="text-lg leading-relaxed">
                  Tình huống <strong className="text-primary">SmartGo</strong> là minh chứng rõ nét cho lý thuyết của{" "}
                  <strong className="text-secondary">C. Mác và V.I. Lênin</strong> về tích lũy tư bản và xu hướng độc quyền
                  trong nền kinh tế thị trường:
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {[
                  {
                    icon: TrendingUp,
                    title: "Tích lũy tư bản",
                    desc: "Chuyển hóa lợi nhuận thành vốn đầu tư mở rộng, từ startup nhỏ thành người dẫn đầu thị trường.",
                    color: "blue",
                  },
                  {
                    icon: Crown,
                    title: "Độc quyền hình thành",
                    desc: "70% thị phần tạo rào cản cho đối thủ, thể hiện quy luật tập trung và tích tụ tư bản.",
                    color: "purple",
                  },
                  {
                    icon: Scale,
                    title: "Cần điều tiết",
                    desc: "Nhà nước cần cân bằng giữa khuyến khích đổi mới và ngăn chặn lạm dụng vị thế độc quyền.",
                    color: "green",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  const colors: Record<string, string> = {
                    blue: "bg-blue-500/20 text-blue-400",
                    purple: "bg-purple-500/20 text-purple-400",
                    green: "bg-green-500/20 text-green-400",
                  };
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass p-4 rounded-lg"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className={`w-8 h-8 ${colors[item.color]} rounded-full flex items-center justify-center`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="font-semibold">{item.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </motion.div>
                  );
                })}
              </div>

              <Alert className="border-yellow-500/50 bg-yellow-900/20">
                <Sparkles className="h-4 w-4 text-yellow-400" />
                <AlertTitle>Gợi mở</AlertTitle>
                <AlertDescription>
                  Xu hướng độc quyền trong nền kinh tế số đặt ra nhiều thách thức mới cho lý thuyết kinh tế chính trị. Cần nghiên
                  cứu sâu hơn về vai trò của dữ liệu, thuật toán và trí tuệ nhân tạo trong việc hình thành các hình thức độc quyền
                  hiện đại.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </motion.div>

        {/* References */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="glass">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <BookOpen className="text-primary" />
                Tài liệu tham khảo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="textbook">
                  <AccordionTrigger className="hover:text-primary">
                    <div className="flex items-center gap-2">
                      <Book className="w-4 h-4" />
                      Giáo trình chính
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    <div className="glass p-4 rounded-lg">
                      <p className="font-semibold mb-1">Giáo trình Kinh tế chính trị Mác - Lênin</p>
                      <p className="text-sm text-muted-foreground mb-2">
                        Học viện Chính trị Quốc gia Hồ Chí Minh (2021)
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <FileText className="w-3 h-3" />
                        <span>Trang 124-149: Chương 4 - Cạnh tranh và độc quyền</span>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="original">
                  <AccordionTrigger className="hover:text-primary">
                    <div className="flex items-center gap-2">
                      <Library className="w-4 h-4" />
                      Tác phẩm gốc
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    <div className="glass p-4 rounded-lg">
                      <p className="font-semibold">C. Mác & Ph. Ăngghen</p>
                      <p className="text-sm text-muted-foreground">"Tư bản" (Das Kapital), Tập I, Chương 23-25</p>
                    </div>
                    <div className="glass p-4 rounded-lg">
                      <p className="font-semibold">V.I. Lênin</p>
                      <p className="text-sm text-muted-foreground">
                        "Chủ nghĩa đế quốc là giai đoạn cao nhất của chủ nghĩa tư bản" (1916)
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="research">
                  <AccordionTrigger className="hover:text-primary">
                    <div className="flex items-center gap-2">
                      <FileBarChart className="w-4 h-4" />
                      Báo cáo & Nghiên cứu
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    {[
                      {
                        title: "Vietnam Tech Startup Report 2023",
                        author: "Topica Founder Institute & Vietnam Silicon Valley",
                        href: "https://nic.gov.vn/img/wpuploads/2023/04/VIE_Vietnam-Innovation-Tech-Investment-Report-2023_final.pdf"
                      },
                      { 
                        title: "Digital Economy in Vietnam", 
                        author: "World Bank (2023)",
                        href: "https://hcma.vn/en/Pages/chi-tiet-tin.aspx?ItemID=1049#:~:text=Vietnam%20has%20the%20fastest%20growing,%25%20of%20GDP%2C%20this%20year."
                      },
                      { 
                        title: "Southeast Asia Tech Investment Report", 
                        author: "Cento Ventures (2023)",
                        href: "https://cento.vc/reports/southeast-asia-tech-investment-2024/"
                      },
                    ].map((report, idx) => (
                      <div key={idx} className="glass p-4 rounded-lg">
                        <p className="font-semibold mb-1">{report.title}</p>
                        <p className="text-sm text-muted-foreground mb-2">{report.author}</p>
                        <a
                          href={report.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-xs text-primary hover:text-primary/80 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Xem báo cáo
                        </a>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="legal">
                  <AccordionTrigger className="hover:text-primary">
                    <div className="flex items-center gap-2">
                      <Scale className="w-4 h-4" />
                      Văn bản pháp luật
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    {[
                      { title: "Luật Cạnh tranh số 23/2018/QH14", date: "01/07/2019" },
                      { title: "Nghị định 15/2020/NĐ-CP", date: "15/03/2020" },
                      { title: "Nghị định 13/2023/NĐ-CP", date: "01/07/2023" },
                    ].map((doc, idx) => (
                      <div key={idx} className="glass p-4 rounded-lg">
                        <p className="font-semibold mb-1">{doc.title}</p>
                        <p className="text-sm text-muted-foreground mb-2">
                          Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam
                        </p>
                        <Badge variant="outline" className="text-xs">
                          Hiệu lực từ {doc.date}
                        </Badge>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="articles">
                  <AccordionTrigger className="hover:text-primary">
                    <div className="flex items-center gap-2">
                      <Newspaper className="w-4 h-4" />
                      Bài báo & Tin tức
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    {[
                      { title: "Xu hướng độc quyền trong nền kinh tế số", source: "Tạp chí Kinh tế & Phát triển, số 295 (2023)" },
                      { title: "Startup Việt Nam và cuộc đua thu hút vốn FDI", source: "VnExpress, 15/08/2023" },
                      {
                        title: "Cạnh tranh và độc quyền trong thị trường taxi công nghệ",
                        source: "Vietnam Economic Review, 22/09/2023",
                      },
                    ].map((article, idx) => (
                      <div key={idx} className="glass p-4 rounded-lg">
                        <p className="font-semibold mb-1">"{article.title}"</p>
                        <p className="text-sm text-muted-foreground">{article.source}</p>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* Author Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="glass border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Bot className="text-purple-400" />
                Thông tin case study
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Đây là case study học thuật mô phỏng, được xây dựng để minh họa ứng dụng lý thuyết Mác-Lênin vào phân tích xu hướng
                độc quyền trong nền kinh tế thị trường Việt Nam. SmartGo là công ty giả định được tạo ra cho mục đích nghiên cứu và
                giảng dạy.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">Kinh tế chính trị</Badge>
                <Badge variant="outline">Lý thuyết Mác-Lênin</Badge>
                <Badge variant="outline">Startup Việt Nam</Badge>
                <Badge variant="outline">Độc quyền</Badge>
              </div>
              
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ConclusionSection;
