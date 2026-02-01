import { motion, AnimatePresence } from "framer-motion";
import { Book, Check } from "lucide-react";

interface BookTrackerProps {
  completed: boolean[];
  onToggle: (index: number) => void;
}

const BookTracker = ({ completed, onToggle }: BookTrackerProps) => {
  const completedCount = completed.filter(Boolean).length;
  const isAllComplete = completedCount === 40;
  const progress = (completedCount / 40) * 100;

  // Group checkboxes into rows for better visual organization
  const rows = [
    completed.slice(0, 10),
    completed.slice(10, 20),
    completed.slice(20, 30),
    completed.slice(30, 40),
  ];

  return (
    <div className="card-habit">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-dark/10 flex items-center justify-center">
            <Book className="w-6 h-6 text-emerald-dark" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground">Book Pages</h3>
            <p className="text-sm text-muted-foreground">Daily reading goal</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-primary">{completedCount}</span>
          <span className="text-muted-foreground">/40</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-dark to-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        />
      </div>

      <div className="space-y-2">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2 justify-center">
            {row.map((isChecked, colIndex) => {
              const index = rowIndex * 10 + colIndex;
              return (
                <motion.button
                  key={index}
                  onClick={() => onToggle(index)}
                  className={`w-7 h-7 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
                    isChecked
                      ? "bg-emerald-dark border-emerald-dark"
                      : "border-border hover:border-primary/50"
                  }`}
                  whileTap={{ scale: 0.85 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <AnimatePresence mode="wait">
                    {isChecked && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      >
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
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
            <span className="text-gradient-gold font-semibold">📚 40 pages complete!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookTracker;
