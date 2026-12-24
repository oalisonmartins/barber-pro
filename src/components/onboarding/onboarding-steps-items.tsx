"use client";

import { ChevronDown } from "lucide-react";
import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer";
import { OnboardingStepItem } from "./onboarding-step-item";

export function OnboardingStepsItems() {
  const { steps, currentStep } = useContext(OnboardingContext);
  const isMobile = useIsMobile();

  return isMobile ? (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <p className="font-medium text-foreground text-sm">
          Etapa {currentStep.id} de {steps.length}
        </p>

        <Drawer showSwipeHandle swipeDirection="down">
          <DrawerTrigger
            render={
              <Button
                className="size-fit p-0 text-primary hover:bg-transparent hover:text-primary/70 dark:hover:bg-transparent"
                size="lg"
                variant="ghost"
              >
                Ver etapas
                <ChevronDown className="size-4" />
              </Button>
            }
          />

          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle className="font-semibold text-xl">Etapas da configuração</DrawerTitle>
            </DrawerHeader>

            <div className="p-4">
              {steps.map((step) => (
                <OnboardingStepItem key={step.id} step={step} />
              ))}
            </div>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="flex items-center gap-2">
        {steps.map((step) => (
          <div className={cn("h-1 w-full rounded-full bg-accent", step.isCompleted && "bg-primary")} key={step.id} />
        ))}
      </div>
    </div>
  ) : (
    <>
      <div className="space-y-2">
        <p className="font-medium text-foreground text-sm">
          Etapa <span className="font-mono">{currentStep.id}</span> de <span className="font-mono">{steps.length}</span>
        </p>

        <div className="flex items-center gap-2">
          {steps.map((step) => (
            <div className={cn("h-1 w-full rounded-full bg-accent", step.isCompleted && "bg-primary")} key={step.id} />
          ))}
        </div>
      </div>

      {steps.map((step) => (
        <OnboardingStepItem key={step.id} step={step} />
      ))}
    </>
  );
}
