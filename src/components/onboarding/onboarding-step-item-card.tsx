"use client";

import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { AppointmentsLinkStepCard } from "./appointments-link-step-card";
import { BusinessHoursStepCard } from "./business-hours-step-card";
import { ServicesAndPricingStepCard } from "./services-and-pricing-step-card";
import { TeamStepCard } from "./team-step-card";

export function OnboardingStepItemCard() {
  const { currentStep } = useContext(OnboardingContext);

  return currentStep.id === 1 ? (
    <BusinessHoursStepCard />
  ) : currentStep.id === 2 ? (
    <ServicesAndPricingStepCard />
  ) : currentStep.id === 3 ? (
    <TeamStepCard />
  ) : (
    currentStep.id === 4 && <AppointmentsLinkStepCard />
  );
}
