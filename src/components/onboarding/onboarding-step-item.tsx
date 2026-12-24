"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { cn } from "@/lib/utils";
import type { OnboardingStep } from "@/types/onboarding";

interface OnboardingStepItemProps extends React.ComponentProps<"button"> {
  step: OnboardingStep;
  isCollapsible?: boolean;
}

export function OnboardingStepItem({ step, isCollapsible = false, onClick, ...props }: OnboardingStepItemProps) {
  const { goTo, currentStep } = useContext(OnboardingContext);

  return (
    <button
      {...props}
      className={cn(
        "relative w-full cursor-pointer rounded-[10px] bg-transparent p-3 text-left transition-all will-change-[background-color] hover:opacity-80",
        currentStep.id === step.id && "bg-accent",
        props.className,
      )}
      onClick={(event) => (step.id !== currentStep.id ? goTo(step.id) : onClick?.(event))}
      type="button"
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-7 items-center justify-center rounded-full border border-muted-foreground bg-transparent font-semibold text-muted-foreground text-xs",
            currentStep.id === step.id && "border-primary text-primary",
            currentStep.id !== step.id && step.isCompleted && "border-primary bg-primary/15 text-primary",
          )}
        >
          {step.id !== currentStep.id && step.isCompleted ? <Check className="size-4" /> : step.id}
        </div>

        <div>
          <b className="font-medium text-foreground text-sm">{step.title}</b>
          <p className="text-muted-foreground text-xs">{step.description}</p>
        </div>
      </div>

      {isCollapsible && <ChevronsUpDown className="absolute top-1/2 right-3 size-5 -translate-y-1/2" />}
    </button>
  );
}
