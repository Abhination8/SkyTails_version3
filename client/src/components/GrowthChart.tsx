import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const data = [
  { month: "Jan", amount: 15 },
  { month: "Feb", amount: 35 },
  { month: "Mar", amount: 60 },
  { month: "Apr", amount: 85 },
  { month: "May", amount: 120 },
  { month: "Jun", amount: 160 },
  { month: "Jul", amount: 210 },
];

export function GrowthChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <Card className="border-none shadow-xl shadow-blue-900/5 overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 pb-8">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium text-slate-700">Care Fund Growth</CardTitle>
            <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              +12% APY
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-[250px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(213, 94%, 68%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(213, 94%, 68%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="month" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                  itemStyle={{ color: "hsl(222, 47%, 11%)", fontWeight: 600 }}
                  cursor={{ stroke: "hsl(213, 94%, 68%)", strokeWidth: 2 }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="hsl(213, 94%, 68%)"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorAmount)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
