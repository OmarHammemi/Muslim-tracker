import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, addMonths, subMonths, isToday, startOfDay, isBefore, isAfter } from "date-fns";
import SimpleHabitCheck from "@/components/SimpleHabitCheck";
import BasketballCounter from "@/components/BasketballCounter";
import MonthlyCalendar from "@/components/MonthlyCalendar";
import ProgressChart from "@/components/ProgressChart";
import DailyProgress from "@/components/DailyProgress";

interface DayProgress {
  quran: boolean;
  linkedin: number;
  book: boolean;
}

const Index = () => {
  const today = startOfDay(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [currentMonth, setCurrentMonth] = useState<Date>(today);
  
  // Progress data stored by date key (yyyy-MM-dd)
  const [progressData, setProgressData] = useState<Record<string, DayProgress>>(() => {
    const saved = localStorage.getItem("habitProgress");
    return saved ? JSON.parse(saved) : {};
  });

  // Save to localStorage whenever progressData changes
  useEffect(() => {
    localStorage.setItem("habitProgress", JSON.stringify(progressData));
  }, [progressData]);

  const selectedDateKey = format(selectedDate, "yyyy-MM-dd");
  const currentDayProgress = progressData[selectedDateKey] || { quran: false, linkedin: 0, book: false };

  // Check if selected date is in the past (not today)
  const isPastDate = isBefore(startOfDay(selectedDate), today) && !isToday(selectedDate);
  const isFutureDate = isAfter(startOfDay(selectedDate), today);

  const updateProgress = (updates: Partial<DayProgress>) => {
    if (isFutureDate) return; // Can't update future dates
    
    setProgressData(prev => ({
      ...prev,
      [selectedDateKey]: {
        ...currentDayProgress,
        ...updates,
      }
    }));
  };

  const toggleQuran = () => {
    updateProgress({ quran: !currentDayProgress.quran });
  };

  const toggleBook = () => {
    updateProgress({ book: !currentDayProgress.book });
  };

  const incrementLinkedIn = () => {
    if (currentDayProgress.linkedin < 100) {
      updateProgress({ linkedin: currentDayProgress.linkedin + 1 });
    }
  };

  const resetLinkedIn = () => {
    updateProgress({ linkedin: 0 });
  };

  const handlePrevMonth = () => {
    const minDate = new Date(2026, 1, 1); // February 2026
    const newMonth = subMonths(currentMonth, 1);
    if (newMonth >= minDate) {
      setCurrentMonth(newMonth);
    }
  };

  const handleNextMonth = () => {
    const maxDate = new Date(2026, 11, 31); // December 2026
    const newMonth = addMonths(currentMonth, 1);
    if (newMonth <= maxDate) {
      setCurrentMonth(newMonth);
    }
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(startOfDay(date));
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-lg mx-auto">
        <DailyProgress
          quranComplete={currentDayProgress.quran}
          linkedInCount={currentDayProgress.linkedin}
          bookComplete={currentDayProgress.book}
          selectedDate={selectedDate}
        />

        {isFutureDate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-secondary/50 rounded-xl p-4 text-center mb-6"
          >
            <p className="text-muted-foreground">
              🔮 You can't track future days yet!
            </p>
          </motion.div>
        )}

        <motion.div
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <SimpleHabitCheck
              title="Quran"
              subtitle="Daily recitation"
              amount="10 Ayat"
              checked={currentDayProgress.quran}
              onToggle={toggleQuran}
              icon="quran"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className={isFutureDate ? "opacity-50 pointer-events-none" : ""}
          >
            <BasketballCounter
              count={currentDayProgress.linkedin}
              onIncrement={incrementLinkedIn}
              onReset={resetLinkedIn}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <SimpleHabitCheck
              title="Book"
              subtitle="Daily reading"
              amount="40 Pages"
              checked={currentDayProgress.book}
              onToggle={toggleBook}
              icon="book"
            />
          </motion.div>
        </motion.div>

        {/* Calendar Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8"
        >
          <MonthlyCalendar
            currentMonth={currentMonth}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            progressData={progressData}
            onDayClick={handleDayClick}
            selectedDate={selectedDate}
          />
        </motion.div>

        {/* Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6"
        >
          <ProgressChart
            progressData={progressData}
            currentMonth={currentMonth}
          />
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 pb-8"
        >
          <p className="text-muted-foreground text-sm">
            Stay consistent. Small steps lead to big results.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-2">
            Feb 2026 - Dec 2026
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
