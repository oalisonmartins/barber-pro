"use client";

import { useContext } from "react";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { OnboardingContext } from "@/contexts/onboarding";
import { useIsMobile } from "@/hooks/use-mobile";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { OnboardingStepItem } from "./onboarding-step-item";

export function OnboardingStepsItems() {
  const { currentStep } = useContext(OnboardingContext);

  const isMobile = useIsMobile();

  return isMobile ? (
    <Collapsible>
      <CollapsibleTrigger
        className="w-full"
        nativeButton
        render={<OnboardingStepItem isCollapsible step={currentStep} />}
      />

      <CollapsibleContent>
        {ONBOARDING_STEPS.filter((step) => step.id !== currentStep.id).map((step) => (
          <OnboardingStepItem key={step.id} step={step} />
        ))}
      </CollapsibleContent>
    </Collapsible>
  ) : (
    ONBOARDING_STEPS.map((step) => <OnboardingStepItem key={step.id} step={step} />)
  );
}
