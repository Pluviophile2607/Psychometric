"use client";

import { FingerprintScanner } from "@/components/scanner/FingerprintScanner";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  const handleScanComplete = () => {
    // Delay slightly for effect before routing
    setTimeout(() => {
      router.push("/assessment");
    }, 1000);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 relative overflow-hidden">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        {/* Header content if any */}
      </div>

      <div className="relative flex place-items-center flex-col gap-8">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="text-center space-y-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl font-orbitron bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 glow-text">
            PSYCHESCAN AI
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base">
            Initiate neural interface for cognitive pattern analysis.
          </p>
        </motion.div>

        <div className="mt-12">
          <FingerprintScanner onScanComplete={handleScanComplete} />
        </div>
      </div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
    </main>
  );
}
