import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { format, eachDayOfInterval, startOfMonth, endOfMonth, subDays } from "date-fns";

interface DayProgress {
  quran: boolean;
  linkedin: number;
  book: boolean;
}

interface ProgressChartProps {
  progressData: Record<string, DayProgress>;
  currentMonth: Date;
}

const ProgressChart = ({ progressData, currentMonth }: ProgressChartProps) => {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const today = new Date();
  const endDate = today < monthEnd ? today : monthEnd;
  
  // Only show data up to today
  const days = eachDayOfInterval({ start: monthStart, end: endDate });

  const chartData = days.map(day => {
    const dateKey = format(day, "yyyy-MM-dd");
    const dayData = progressData[dateKey];
    
    let score = 0;
    if (dayData) {
      if (dayData.quran) score += 33.33;
      if (dayData.linkedin >= 100) score += 33.33;
      if (dayData.book) score += 33.34;
    }

    return {
      date: format(day, "d"),
      fullDate: format(day, "MMM d"),
      progress: Math.round(score),
    };
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{payload[0].payload.fullDate}</p>
          <p className="text-sm text-primary font-semibold">{payload[0].value}% complete</p>
        </div>
      );
    }
    return null;
  };

  // Calculate stats
  const completeDays = Object.values(progressData).filter(
    d => d.quran && d.linkedin >= 100 && d.book
  ).length;

  const avgProgress = chartData.length > 0 
    ? Math.round(chartData.reduce((sum, d) => sum + d.progress, 0) / chartData.length)
    : 0;

  return (
    <motion.div
      className="card-habit"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="font-semibold text-lg text-foreground mb-2">Monthly Progress</h3>
      <p className="text-sm text-muted-foreground mb-4">{format(currentMonth, "MMMM yyyy")}</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-primary">{completeDays}</p>
          <p className="text-xs text-muted-foreground">Perfect Days</p>
        </div>
        <div className="bg-secondary/50 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-gold">{avgProgress}%</p>
          <p className="text-xs text-muted-foreground">Avg Progress</p>
        </div>
      </div>

      {/* Chart */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 45%, 35%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(160, 45%, 35%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(160, 15%, 45%)" }}
              interval="preserveStartEnd"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "hsl(160, 15%, 45%)" }}
              domain={[0, 100]}
              ticks={[0, 50, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="progress"
              stroke="hsl(160, 45%, 35%)"
              strokeWidth={2}
              fill="url(#progressGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ProgressChart;
