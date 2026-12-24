"use client";

import { useContext } from "react";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { OnboardingContext } from "@/contexts/onboarding";
import { Progress } from "../ui/progress";

export function OnboardingStepProgress() {
  const { currentStep } = useContext(OnboardingContext);

  const progress = (currentStep.index / ONBOARDING_STEPS.length) * 100;
  const progressPercent = Intl.NumberFormat("pt-BR", {
    style: "percent",
    maximumFractionDigits: 2,
  }).format(progress / 100);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-foreground text-sm">
        <p>Progresso</p>
        <p className="font-mono">{progressPercent}</p>
      </div>

      <Progress value={progress} />
    </div>
  );
}
