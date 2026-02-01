import { motion, AnimatePresence } from "framer-motion";
import { Mail, Plus, Minus, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";

interface LinkedInCounterProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

const LinkedInCounter = ({ count, onIncrement, onDecrement, onReset }: LinkedInCounterProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const progress = Math.min((count / 100) * 100, 100);
  const isComplete = count >= 100;

  const handleIncrement = () => {
    setIsAnimating(true);
    onIncrement();
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <div className="card-habit relative overflow-hidden">
      {/* Progress background */}
      <motion.div
        className="absolute inset-0 bg-primary/5 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-gold" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground">LinkedIn / Email</h3>
              <p className="text-sm text-muted-foreground">Daily outreach</p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 mb-6">
          <motion.button
            onClick={onDecrement}
            disabled={count <= 0}
            className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:bg-secondary/80 transition-colors"
            whileTap={{ scale: 0.9 }}
          >
            <Minus className="w-5 h-5 text-foreground" />
          </motion.button>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.span
                key={count}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="text-5xl font-bold text-primary block"
              >
                {count}
              </motion.span>
            </AnimatePresence>
            <span className="text-muted-foreground text-lg absolute -right-8 top-1/2 -translate-y-1/2">/100</span>
          </div>

          <motion.button
            onClick={handleIncrement}
            disabled={count >= 100}
            className="btn-counter w-14 h-14 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            whileTap={{ scale: 0.95 }}
            animate={isAnimating ? { scale: [1, 1.1, 1] } : {}}
          >
            <Plus className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-emerald-light rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>

        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-4 text-center flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-gradient-gold font-semibold">100 outreach complete!</span>
              <Sparkles className="w-4 h-4 text-gold" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LinkedInCounter;
