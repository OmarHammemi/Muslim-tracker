import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday, isBefore, startOfDay } from "date-fns";

interface DayProgress {
  quran: boolean;
  linkedin: number;
  book: boolean;
}

interface MonthlyCalendarProps {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  progressData: Record<string, DayProgress>;
  onDayClick: (date: Date) => void;
  selectedDate: Date;
}

const MonthlyCalendar = ({ 
  currentMonth, 
  onPrevMonth, 
  onNextMonth, 
  progressData,
  onDayClick,
  selectedDate
}: MonthlyCalendarProps) => {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Get the day of week for the first day (0 = Sunday)
  const startDayOfWeek = monthStart.getDay();
  
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getCompletionLevel = (date: Date): number => {
    const dateKey = format(date, "yyyy-MM-dd");
    const dayData = progressData[dateKey];
    if (!dayData) return 0;
    
    let score = 0;
    if (dayData.quran) score += 1;
    if (dayData.linkedin >= 100) score += 1;
    if (dayData.book) score += 1;
    return score;
  };

  const getCompletionColor = (level: number): string => {
    switch (level) {
      case 3: return "bg-primary shadow-glow-emerald";
      case 2: return "bg-primary/70";
      case 1: return "bg-primary/40";
      default: return "bg-secondary";
    }
  };

  const today = startOfDay(new Date());

  return (
    <div className="card-habit">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onPrevMonth}
          className="p-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-foreground" />
        </button>
        
        <h3 className="font-semibold text-lg text-foreground">
          {format(currentMonth, "MMMM yyyy")}
        </h3>
        
        <button
          onClick={onNextMonth}
          className="p-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs text-muted-foreground font-medium py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for days before month start */}
        {Array.from({ length: startDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square" />
        ))}
        
        {days.map((day, i) => {
          const level = getCompletionLevel(day);
          const isSelected = isSameDay(day, selectedDate);
          const isPast = isBefore(day, today);
          const isTodayDate = isToday(day);
          
          return (
            <motion.button
              key={day.toISOString()}
              onClick={() => onDayClick(day)}
              className={`aspect-square rounded-lg flex items-center justify-center text-sm relative transition-all ${
                isSelected 
                  ? "ring-2 ring-gold ring-offset-2 ring-offset-background" 
                  : ""
              } ${
                isTodayDate ? "font-bold" : ""
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.01 }}
            >
              <div className={`w-full h-full rounded-lg flex items-center justify-center ${
                getCompletionColor(level)
              } ${level > 0 ? "text-primary-foreground" : "text-foreground"}`}>
                {day.getDate()}
              </div>
              {isTodayDate && (
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-secondary" />
          <span>None</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-primary/40" />
          <span>1/3</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-primary/70" />
          <span>2/3</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-primary" />
          <span>All</span>
        </div>
      </div>
    </div>
  );
};

export default MonthlyCalendar;
