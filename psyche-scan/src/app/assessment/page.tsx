import { QuizEngine } from "@/components/quiz/QuizEngine";

export default function AssessmentPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24 bg-black/90">
      <div className="w-full max-w-5xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-8 text-center text-cyan-400 font-orbitron tracking-wider">
          COGNITIVE ASSESSMENT
        </h1>
        <QuizEngine />
      </div>
    </main>
  );
}
