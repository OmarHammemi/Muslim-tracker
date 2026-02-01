import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Check } from "lucide-react";

interface QuranTrackerProps {
  completed: boolean[];
  onToggle: (index: number) => void;
}

const QuranTracker = ({ completed, onToggle }: QuranTrackerProps) => {
  const completedCount = completed.filter(Boolean).length;
  const isAllComplete = completedCount === 10;

  return (
    <div className="card-habit">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground">Quran</h3>
            <p className="text-sm text-muted-foreground font-arabic">١٠ آيات</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-primary">{completedCount}</span>
          <span className="text-muted-foreground">/10</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {completed.map((isChecked, index) => (
          <motion.button
            key={index}
            onClick={() => onToggle(index)}
            className={`checkbox-custom ${isChecked ? "checked" : ""}`}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
          >
            <AnimatePresence mode="wait">
              {isChecked && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <Check className="w-5 h-5 text-primary-foreground" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {isAllComplete && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 text-center"
          >
            <span className="text-gradient-gold font-semibold">✨ ما شاء الله - Complete!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuranTracker;
