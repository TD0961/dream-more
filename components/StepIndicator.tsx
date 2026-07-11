"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  steps: string[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((label, i) => {
        const stepNum = i + 1;
        const isCompleted = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        return (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isCompleted ? "#6366f1" : isActive ? "#6366f1" : "#e5e7eb",
                }}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  isCompleted || isActive ? "text-white" : "text-gray-400"
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : stepNum}
              </motion.div>
              <span className={`text-xs mt-2 font-medium hidden sm:block ${
                isActive ? "text-indigo-600" : "text-gray-400"
              }`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-8 sm:w-16 h-[2px] mx-1 sm:mx-2 mt-[-1rem] sm:mt-0">
                <motion.div
                  initial={false}
                  animate={{ backgroundColor: isCompleted ? "#6366f1" : "#e5e7eb" }}
                  className="h-full rounded-full"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
