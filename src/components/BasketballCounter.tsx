import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";
import { RotateCcw, Sparkles } from "lucide-react";

interface BasketballCounterProps {
  count: number;
  onIncrement: () => void;
  onReset: () => void;
}

interface Ball {
  id: number;
  x: number;
}

const BasketballCounter = ({ count, onIncrement, onReset }: BasketballCounterProps) => {
  const [balls, setBalls] = useState<Ball[]>([]);
  const [ballId, setBallId] = useState(0);
  const progress = Math.min((count / 100) * 100, 100);
  const isComplete = count >= 100;

  const shootBall = useCallback(() => {
    if (count >= 100) return;
    
    const newBall: Ball = {
      id: ballId,
      x: Math.random() * 40 - 20, // Random x offset for variety
    };
    
    setBalls(prev => [...prev, newBall]);
    setBallId(prev => prev + 1);
    onIncrement();

    // Remove ball after animation
    setTimeout(() => {
      setBalls(prev => prev.filter(b => b.id !== newBall.id));
    }, 1000);
  }, [ballId, count, onIncrement]);

  return (
    <div className="card-habit relative overflow-hidden">
      {/* Progress background */}
      <motion.div
        className="absolute inset-0 bg-accent/10 origin-bottom"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: progress / 100 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg text-foreground">LinkedIn / Email</h3>
            <p className="text-sm text-muted-foreground">Tap the ball to shoot!</p>
          </div>
          <button
            onClick={onReset}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Basketball court area */}
        <div className="relative h-48 flex flex-col items-center justify-between py-2">
          {/* Hoop */}
          <div className="relative">
            <div className="w-20 h-3 bg-gradient-to-b from-orange-600 to-orange-700 rounded-full shadow-lg" />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-8 border-4 border-orange-400 rounded-b-full border-t-0" />
            {/* Net effect */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-4">
              <div className="w-full h-full border-l-2 border-r-2 border-b-2 border-dashed border-orange-300/50 rounded-b-lg" />
            </div>
          </div>

          {/* Score display */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={count}
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="text-center"
              >
                <span className="text-5xl font-bold text-primary">{count}</span>
                <span className="text-xl text-muted-foreground">/100</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Flying balls */}
          <AnimatePresence>
            {balls.map((ball) => (
              <motion.div
                key={ball.id}
                className="absolute bottom-16 left-1/2"
                initial={{ 
                  y: 0, 
                  x: ball.x,
                  scale: 1,
                  opacity: 1 
                }}
                animate={{ 
                  y: -120,
                  x: 0,
                  scale: 0.6,
                  opacity: 0
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 0.6,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-orange-800/30">
                    <div className="w-full h-0.5 bg-orange-800/30 mt-3.5" />
                    <div className="w-0.5 h-full bg-orange-800/30 absolute left-1/2 top-0 -translate-x-1/2" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Clickable basketball */}
          <motion.button
            onClick={shootBall}
            disabled={isComplete}
            className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
          >
            {/* Basketball lines */}
            <div className="absolute inset-1 rounded-full border-2 border-orange-800/40 overflow-hidden">
              <div className="absolute w-full h-0.5 bg-orange-800/40 top-1/2 -translate-y-1/2" />
              <div className="absolute w-0.5 h-full bg-orange-800/40 left-1/2 -translate-x-1/2" />
              <div className="absolute w-10 h-10 border-2 border-orange-800/40 rounded-full -left-2 top-1/2 -translate-y-1/2" />
              <div className="absolute w-10 h-10 border-2 border-orange-800/40 rounded-full -right-2 top-1/2 -translate-y-1/2" />
            </div>
          </motion.button>
        </div>

        {/* Progress bar */}
        <div className="h-3 bg-secondary rounded-full overflow-hidden mt-2">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-400 to-gold rounded-full"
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
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="text-gradient-gold font-bold text-lg">Perfect game! 🏀</span>
              <Sparkles className="w-5 h-5 text-gold" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BasketballCounter;
