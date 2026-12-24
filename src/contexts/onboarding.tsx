"use client";

import { createContext, useState } from "react";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import type { OnboardingStep } from "@/types/onboarding";

export type OnboardingContextData = {
  currentStep: OnboardingStep;
  previousStep: OnboardingStep | null;
  nextStep: OnboardingStep | null;
  steps: OnboardingStep[];
  goToNextStep: () => void;
  backToPreviousStep: () => void;
  goTo: (stepId: number) => void;
  markCurrentStepAsComplete: () => void;
};

export const OnboardingContext = createContext<OnboardingContextData>({} as OnboardingContextData);

interface OnboardingContextProviderProps {
  children: React.ReactNode;
}

export function OnboardingContextProvider({ children }: OnboardingContextProviderProps) {
  const [steps, setSteps] = useState<OnboardingStep[]>(ONBOARDING_STEPS);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = steps[currentStepIndex];
  const previousStep = steps[currentStepIndex - 1] ?? null;
  const nextStep = steps[currentStepIndex + 1] ?? null;

  const goToNextStep = () => {
    if (nextStep) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const backToPreviousStep = () => {
    if (previousStep) {
      setSteps((steps) =>
        steps.map((step) =>
          step.id === previousStep.id || step.id === currentStep.id ? { ...step, isCompleted: false } : step,
        ),
      );
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const goTo = (stepId: number) => {
    const stepIndex = steps.findIndex((step) => step.id === stepId);

    if (stepIndex !== -1) {
      setCurrentStepIndex(stepIndex);
    }
  };

  const markCurrentStepAsComplete = () => {
    const newSteps = steps.map((step) => (step.id === currentStep.id ? { ...step, isCompleted: true } : step));
    setSteps(newSteps);
  };

  return (
    <OnboardingContext
      value={{
        currentStep,
        previousStep,
        nextStep,
        steps,
        goToNextStep,
        backToPreviousStep,
        goTo,
        markCurrentStepAsComplete,
      }}
    >
      {children}
    </OnboardingContext>
  );
}
