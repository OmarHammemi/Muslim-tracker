import { motion, AnimatePresence } from "framer-motion";
import { Check, BookOpen, Book } from "lucide-react";

interface SimpleHabitCheckProps {
  title: string;
  subtitle: string;
  amount: string;
  checked: boolean;
  onToggle: () => void;
  icon: "quran" | "book";
}

const SimpleHabitCheck = ({ title, subtitle, amount, checked, onToggle, icon }: SimpleHabitCheckProps) => {
  const Icon = icon === "quran" ? BookOpen : Book;

  return (
    <motion.div
      className="card-habit cursor-pointer"
      onClick={onToggle}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
            checked ? "bg-primary shadow-glow-emerald" : "bg-primary/10"
          }`}>
            <Icon className={`w-7 h-7 transition-colors duration-300 ${
              checked ? "text-primary-foreground" : "text-primary"
            }`} />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className={`text-lg font-medium transition-colors ${
            checked ? "text-primary" : "text-muted-foreground"
          }`}>
            {amount}
          </span>
          
          <motion.div
            className={`w-10 h-10 rounded-full border-3 flex items-center justify-center transition-all duration-300 ${
              checked 
                ? "bg-primary border-primary shadow-glow-emerald" 
                : "border-border hover:border-primary/50"
            }`}
            whileHover={{ scale: 1.1 }}
          >
            <AnimatePresence mode="wait">
              {checked && (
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
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 text-center overflow-hidden"
          >
            <span className="text-gradient-gold font-semibold">
              {icon === "quran" ? "✨ ما شاء الله!" : "📚 Well read!"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SimpleHabitCheck;
