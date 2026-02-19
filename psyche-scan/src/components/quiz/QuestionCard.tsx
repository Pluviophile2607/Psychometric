"use client";

import { motion } from "framer-motion";
import { Question } from "@/data/questions";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  selectedOptionValue: number | null;
  onSelect: (value: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOptionValue,
  onSelect,
}) => {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto p-6 bg-gray-900/50 border border-gray-800 rounded-xl backdrop-blur-sm"
    >
      <h2 className="text-xl md:text-2xl font-bold text-white mb-6">
        {question.text}
      </h2>
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option.value)}
            className={cn(
              "w-full text-left p-4 rounded-lg border transition-all duration-200",
              selectedOptionValue === option.value
                ? "bg-cyan-900/30 border-cyan-500 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                : "bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-800 hover:border-gray-600"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
};
