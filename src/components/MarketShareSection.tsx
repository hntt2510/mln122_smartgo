import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const marketShare = [
  { name: "SmartGo", value: 70, fill: "#3b82f6" },
  { name: "Grab", value: 18, fill: "#10b981" },
  { name: "Gojek", value: 7, fill: "#f59e0b" },
  { name: "Khác", value: 5, fill: "#6b7280" },
];

const revenueData = [
  { year: "2020", revenue: 5, users: 50 },
  { year: "2021", revenue: 45, users: 500 },
  { year: "2022", revenue: 180, users: 2000 },
  { year: "2023", revenue: 420, users: 5500 },
];

const MarketShareSection = () => {
  return (
    <section className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="glass h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Thị phần hiện tại (2023)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={marketShare}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={100}
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={800}
                    >
                      {marketShare.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm text-center">
                    SmartGo chiếm ưu thế tuyệt đối với <span className="font-bold text-primary">70% thị phần</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Area Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass h-full">
              <CardHeader>
                <CardTitle className="text-2xl">Tăng trưởng doanh thu & người dùng</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorRevenue)"
                      name="Doanh thu (triệu USD)"
                    />
                    <Area
                      type="monotone"
                      dataKey="users"
                      stroke="#f59e0b"
                      fillOpacity={1}
                      fill="url(#colorUsers)"
                      name="Người dùng (nghìn)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">$420M</div>
                    <div className="text-xs text-muted-foreground">Doanh thu 2023</div>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-lg text-center">
                    <div className="text-2xl font-bold text-accent">5.5M+</div>
                    <div className="text-xs text-muted-foreground">Người dùng</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MarketShareSection;
