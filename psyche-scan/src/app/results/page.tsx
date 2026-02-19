"use client";

import React, { useEffect, useState } from "react";
import { calculateScores, Scores } from "@/lib/scoring";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ResultsPage() {
  const [scores, setScores] = useState<Scores | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const savedAnswers = localStorage.getItem("quiz_answers");
      if (savedAnswers) {
        const answers = JSON.parse(savedAnswers);
        const calculatedScores = calculateScores(answers);
        setScores(calculatedScores);
      } else {
        router.push("/");
      }
    } catch {
      // Corrupted data — redirect to start
      localStorage.removeItem("quiz_answers");
      router.push("/");
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-cyan-500 font-mono">
        ANALYZING NEURAL PATTERNS...
      </div>
    );
  }

  if (!scores) return null;

  const dominantTrait = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)[0];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-black text-white relative overflow-hidden">
      <div className="z-10 w-full max-w-4xl space-y-12">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-orbitron font-bold bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-cyan-400 glow-text mb-4">
            ANALYSIS COMPLETE
          </h1>
          <p className="text-xl text-gray-300">
            Your Cognitive Superpower is: <span className="text-cyan-400 font-bold">{dominantTrait}</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 backdrop-blur-sm">
                <h2 className="text-2xl font-bold mb-6 text-gray-200">Domain Breakdown</h2>
                <div className="space-y-4">
                    {Object.entries(scores).map(([domain, score]) => (
                        <div key={domain}>
                            <div className="flex justify-between mb-1 text-sm text-gray-400">
                                <span>{domain}</span>
                                <span>{score}</span>
                            </div>
                            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-cyan-600"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(score / 50) * 100}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 backdrop-blur-sm flex flex-col justify-center items-center text-center space-y-6">
                <h3 className="text-xl font-bold text-gray-200">Full Report Generated</h3>
                <p className="text-gray-400 text-sm">
                    A detailed PDF report with personalized insights and career recommendations has been generated.
                </p>
                <Button className="bg-cyan-600 hover:bg-cyan-700 w-full md:w-auto">
                    View Detailed Report
                </Button>
                <Button variant="outline" className="w-full md:w-auto border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white" onClick={() => {
                    localStorage.removeItem("quiz_answers");
                    router.push("/");
                }}>
                    Restart Assessment
                </Button>
            </div>
        </div>
      </div>
      
       {/* Background gradient */}
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black -z-10" />
    </main>
  );
}
