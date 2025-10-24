import { motion } from "framer-motion";
import { useState } from "react";
import { Book, ArrowRight, Layers, Merge } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const TheorySection = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Lý thuyết <span className="text-secondary">Mác</span> về Tích lũy tư bản
          </h2>
          <p className="text-xl text-muted-foreground">Từ lý thuyết đến thực tiễn SmartGo</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Theory Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Tabs defaultValue="concept" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="concept">Khái niệm</TabsTrigger>
                <TabsTrigger value="laws">Quy luật</TabsTrigger>
                <TabsTrigger value="apply">Áp dụng</TabsTrigger>
              </TabsList>

              <TabsContent value="concept">
                <Card className="glass">
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <Book className="text-secondary" />
                        Tích lũy tư bản là gì?
                      </h3>
                      
                      <div className="prose prose-invert max-w-none space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                          Theo C. Mác, <strong className="text-foreground">tích lũy tư bản</strong> là quá trình 
                          chuyển hóa một phần giá trị thặng dư thành tư bản bổ sung 
                          để mở rộng sản xuất.
                        </p>
                        
                        <blockquote className="border-l-4 border-secondary pl-4 italic text-muted-foreground">
                          "Tích lũy tư bản là sản xuất lại quan hệ tư bản chủ nghĩa 
                          trên quy mô ngày càng lớn" - C. Mác
                        </blockquote>
                      </div>
                    </div>

                    <div className="bg-card p-6 rounded-xl border border-border">
                      <h4 className="font-semibold mb-4 text-lg">Chu trình tích lũy:</h4>
                      <div className="flex flex-wrap items-center justify-center gap-4">
                        <Badge variant="outline" className="text-lg px-4 py-2">M (Tiền)</Badge>
                        <ArrowRight className="text-primary" />
                        <Badge variant="outline" className="text-lg px-4 py-2">H (Hàng hóa)</Badge>
                        <ArrowRight className="text-primary" />
                        <Badge variant="outline" className="text-lg px-4 py-2">M' (Tiền tăng)</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-4 text-center">
                        M' = M + ΔM (Giá trị thặng dư)
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="laws">
                <Card className="glass">
                  <CardContent className="p-6">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="concentration">
                        <AccordionTrigger className="text-lg">
                          <div className="flex items-center gap-3">
                            <Layers className="w-5 h-5 text-primary" />
                            <span>Tích tụ tư bản (Concentration)</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pt-4">
                          <p className="text-muted-foreground">
                            Quá trình một nhà tư bản tái đầu tư lợi nhuận (giá trị thặng dư) để mở rộng sản xuất —
                            vốn của doanh nghiệp ngày càng lớn.
                          </p>
                          <div className="bg-primary/10 p-4 rounded-lg">
                            <p className="text-sm font-semibold mb-2">Ví dụ:</p>
                            <p className="text-sm text-muted-foreground">
                              VinFast tái đầu tư lợi nhuận mở rộng từ ô tô điện sang pin và trạm sạc.
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
  
                      <AccordionItem value="centralization">
                        <AccordionTrigger className="text-lg">
                          <div className="flex items-center gap-3">
                            <Merge className="w-5 h-5 text-secondary" />
                            <span>Tập trung tư bản (Centralization)</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pt-4">
                          <p className="text-muted-foreground">
                            Hợp nhất các tư bản riêng lẻ thành tư bản lớn hơn thông qua sáp nhập, 
                            mua lại (M&A).
                          </p>
                          <div className="bg-secondary/10 p-4 rounded-lg">
                            <p className="text-sm font-semibold mb-2">Ví dụ SmartGo:</p>
                            <p className="text-sm text-muted-foreground">
                              Mua lại 7 startup nhỏ về giao hàng và thanh toán, loại bỏ đối thủ cạnh tranh.
                            </p>
                            <p className="text-sm text-muted-foreground mt-2">
                              (Tương tự: Grab mua lại Uber Đông Nam Á — tập trung thị phần về một bên.)
                            </p>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="apply">
                <Card className="glass">
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left p-3 font-semibold">Lý thuyết</th>
                            <th className="text-left p-3 font-semibold">SmartGo</th>
                            <th className="text-center p-3 font-semibold">Phân tích</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border hover:bg-card/50 transition-colors">
                            <td className="p-3 text-muted-foreground">Tích lũy giá trị thặng dư</td>
                            <td className="p-3">Thu hút vốn đầu tư $250M+</td>
                            <td className="p-3 text-center">
                              <Badge variant="default" className="bg-green-500/20 text-green-400">✓ Phù hợp</Badge>
                            </td>
                          </tr>
                          <tr className="border-b border-border hover:bg-card/50 transition-colors">
                            <td className="p-3 text-muted-foreground">Tập trung tư bản</td>
                            <td className="p-3">Mở rộng 5 dịch vụ</td>
                            <td className="p-3 text-center">
                              <Badge variant="default" className="bg-green-500/20 text-green-400">✓ Phù hợp</Badge>
                            </td>
                          </tr>
                          <tr className="hover:bg-card/50 transition-colors">
                            <td className="p-3 text-muted-foreground">Tích tụ (M&A)</td>
                            <td className="p-3">Mua lại 7 startup</td>
                            <td className="p-3 text-center">
                              <Badge variant="default" className="bg-green-500/20 text-green-400">✓ Phù hợp</Badge>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>

          {/* Right: Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-20 h-fit"
          >
            <Card className="glass">
              <CardHeader>
                <CardTitle>Chu trình tích lũy SmartGo</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-8">
                  {[
                    { step: "1", title: "Vốn ban đầu", desc: "$2M từng lập viên", color: "bg-blue-500" },
                    { step: "2", title: "Sản xuất dịch vụ", desc: "Phát triển nền tảng AI", color: "bg-purple-500" },
                    { step: "3", title: "Thu lợi nhuận", desc: "Doanh thu từ người dùng", color: "bg-green-500" },
                    { step: "4", title: "Tái đầu tư", desc: "Mở rộng thị trường", color: "bg-orange-500" },
                    { step: "5", title: "Độc quyền", desc: "70% thị phần", color: "bg-red-500" },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
                        {item.step}
                      </div>
                      <div>
                        <div className="font-semibold">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TheorySection;
