"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import { QuestionCard } from "./QuestionCard";
import { ProgressBar } from "./ProgressBar";
import { Button } from "@/components/ui/button";

export const QuizEngine = () => {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem("quiz_answers");
      if (savedAnswers) {
        const parsed = JSON.parse(savedAnswers);
        setAnswers(parsed);
        const answeredIds = Object.keys(parsed).map(Number);
        if (answeredIds.length > 0) {
          const lastAnsweredId = Math.max(...answeredIds);
          const lastIndex = questions.findIndex((q) => q.id === lastAnsweredId);
          if (lastIndex !== -1 && lastIndex < questions.length - 1) {
            setCurrentQuestionIndex(lastIndex + 1);
          }
        }
      }
    } catch {
      // Corrupted localStorage — start fresh
      localStorage.removeItem("quiz_answers");
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("quiz_answers", JSON.stringify(answers));
    }
  }, [answers, isLoaded]);

  const handleSelectOption = useCallback(
    (value: number) => {
      const currentQuestionId = questions[currentQuestionIndex].id;
      setAnswers((prev) => ({ ...prev, [currentQuestionId]: value }));

      setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
          setCurrentQuestionIndex((prev) => prev + 1);
        } else {
          router.push("/results");
        }
      }, 400);
    },
    [currentQuestionIndex, router]
  );

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }, [currentQuestionIndex]);

  if (!isLoaded) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <p className="text-cyan-500 font-mono animate-pulse">LOADING ASSESSMENT...</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2 font-mono">
          <span>QUESTION {currentQuestionIndex + 1}/{questions.length}</span>
          <span>{Math.round(progress)}% COMPLETE</span>
        </div>
        <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
      </div>

      <div className="min-h-[400px] flex items-center justify-center">
        <QuestionCard
          question={currentQuestion}
          selectedOptionValue={answers[currentQuestion.id] ?? null}
          onSelect={handleSelectOption}
        />
      </div>

      <div className="flex justify-between mt-8">
        <Button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="bg-gray-800 hover:bg-gray-700 text-white"
        >
          Previous
        </Button>
      </div>
    </div>
  );
};
