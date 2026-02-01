import { useState } from "react";
import { motion } from "framer-motion";
import QuranTracker from "@/components/QuranTracker";
import LinkedInCounter from "@/components/LinkedInCounter";
import BookTracker from "@/components/BookTracker";
import DailyProgress from "@/components/DailyProgress";

const Index = () => {
  const [quranCompleted, setQuranCompleted] = useState<boolean[]>(Array(10).fill(false));
  const [linkedInCount, setLinkedInCount] = useState(0);
  const [bookCompleted, setBookCompleted] = useState<boolean[]>(Array(40).fill(false));

  const toggleQuran = (index: number) => {
    setQuranCompleted(prev => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const toggleBook = (index: number) => {
    setBookCompleted(prev => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const incrementLinkedIn = () => {
    if (linkedInCount < 100) {
      setLinkedInCount(prev => prev + 1);
    }
  };

  const decrementLinkedIn = () => {
    if (linkedInCount > 0) {
      setLinkedInCount(prev => prev - 1);
    }
  };

  const resetLinkedIn = () => {
    setLinkedInCount(0);
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-lg mx-auto">
        <DailyProgress
          quranComplete={quranCompleted.filter(Boolean).length}
          linkedInCount={linkedInCount}
          bookComplete={bookCompleted.filter(Boolean).length}
        />

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <QuranTracker completed={quranCompleted} onToggle={toggleQuran} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <LinkedInCounter
              count={linkedInCount}
              onIncrement={incrementLinkedIn}
              onDecrement={decrementLinkedIn}
              onReset={resetLinkedIn}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <BookTracker completed={bookCompleted} onToggle={toggleBook} />
          </motion.div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 pb-8"
        >
          <p className="text-muted-foreground text-sm">
            Stay consistent. Small steps lead to big results.
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;
