"use client";

import { createContext, useState } from "react";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import type { OnboardingStep } from "@/types/onboarding";

export type OnboardingContextData = {
  currentStep: OnboardingStep;
  previousStep: OnboardingStep | null;
  nextStep: OnboardingStep | null;
  goToNextStep: () => void;
  backToPreviousStep: () => void;
  goTo: (stepId: number) => void;
  markCurrentStepAsComplete: () => void;
  markStepAsIncomplete: (stepIndex: number) => void;
};

export const OnboardingContext = createContext<OnboardingContextData>({} as OnboardingContextData);

interface OnboardingContextProviderProps {
  children: React.ReactNode;
}

export function OnboardingContextProvider({ children }: OnboardingContextProviderProps) {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>(ONBOARDING_STEPS[0]);
  const [previousStep, setPreviousStep] = useState<OnboardingStep | null>(null);
  const [nextStep, setNextStep] = useState<OnboardingStep | null>(ONBOARDING_STEPS[1]);

  const goToNextStep = () => {
    if (!nextStep) {
      return;
    }

    const currentStepIndex = ONBOARDING_STEPS.indexOf(currentStep);
    const nextStepIndex = ONBOARDING_STEPS.indexOf(nextStep);

    setPreviousStep(ONBOARDING_STEPS[currentStepIndex]);
    setCurrentStep(ONBOARDING_STEPS[nextStepIndex]);
    setNextStep(ONBOARDING_STEPS[nextStepIndex + 1]);
  };

  const backToPreviousStep = () => {
    if (!previousStep) {
      return;
    }

    if (!nextStep) {
      const currentStepIndex = ONBOARDING_STEPS.indexOf(currentStep);
      const previousStepIndex = ONBOARDING_STEPS.indexOf(previousStep);

      setCurrentStep(ONBOARDING_STEPS[previousStepIndex]);
      setNextStep(ONBOARDING_STEPS[currentStepIndex + 1]);
      setPreviousStep(ONBOARDING_STEPS[previousStepIndex - 1]);

      return;
    }

    const currentStepIndex = ONBOARDING_STEPS.indexOf(currentStep);
    const previousStepIndex = ONBOARDING_STEPS.indexOf(previousStep);

    setCurrentStep(ONBOARDING_STEPS[previousStepIndex]);
    setNextStep(ONBOARDING_STEPS[currentStepIndex]);
    setPreviousStep(ONBOARDING_STEPS[previousStepIndex - 1]);
  };

  const goTo = (stepId: number) => {
    const step = ONBOARDING_STEPS.find((step) => step.id === stepId);

    if (!step) {
      return;
    }

    const stepIndex = ONBOARDING_STEPS.indexOf(step);

    setCurrentStep(step);
    setPreviousStep(ONBOARDING_STEPS[stepIndex - 1]);
    setNextStep(ONBOARDING_STEPS[stepIndex + 1]);
  };

  const markCurrentStepAsComplete = () => {
    ONBOARDING_STEPS[currentStep.index].isCompleted = true;
  };

  const markStepAsIncomplete = (stepIndex: number) => {
    ONBOARDING_STEPS[stepIndex].isCompleted = false;
  };

  return (
    <OnboardingContext
      value={{
        currentStep,
        previousStep,
        nextStep,
        goToNextStep,
        backToPreviousStep,
        goTo,
        markCurrentStepAsComplete,
        markStepAsIncomplete,
      }}
    >
      {children}
    </OnboardingContext>
  );
}
