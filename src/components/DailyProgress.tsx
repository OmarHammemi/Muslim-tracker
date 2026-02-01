import { motion } from "framer-motion";
import { Trophy, Moon, Sun } from "lucide-react";

interface DailyProgressProps {
  quranComplete: number;
  linkedInCount: number;
  bookComplete: number;
}

const DailyProgress = ({ quranComplete, linkedInCount, bookComplete }: DailyProgressProps) => {
  const quranProgress = (quranComplete / 10) * 100;
  const linkedInProgress = Math.min((linkedInCount / 100) * 100, 100);
  const bookProgress = (bookComplete / 40) * 100;
  const overallProgress = (quranProgress + linkedInProgress + bookProgress) / 3;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const Icon = hour >= 18 || hour < 6 ? Moon : Sun;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-8"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon className="w-5 h-5 text-gold" />
        <span className="text-muted-foreground">{greeting}</span>
      </div>
      
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        Daily Progress
      </h1>
      
      <p className="text-muted-foreground mb-6">
        {new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </p>

      {/* Overall progress circle */}
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-secondary"
          />
          <motion.circle
            cx="64"
            cy="64"
            r="56"
            stroke="url(#progressGradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 56}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - overallProgress / 100) }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(160, 45%, 35%)" />
              <stop offset="100%" stopColor="hsl(45, 85%, 55%)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {overallProgress === 100 ? (
            <Trophy className="w-8 h-8 text-gold" />
          ) : (
            <>
              <span className="text-2xl font-bold text-foreground">{Math.round(overallProgress)}%</span>
              <span className="text-xs text-muted-foreground">complete</span>
            </>
          )}
        </div>
      </div>

      {overallProgress === 100 && (
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 text-gradient-gold font-semibold text-lg"
        >
          🎉 All goals achieved!
        </motion.p>
      )}
    </motion.div>
  );
};

export default DailyProgress;
