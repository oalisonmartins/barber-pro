"use client";

import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { NewServiceDialog } from "./new-service-dialog";
import { NewServiceDrawer } from "./new-service-drawer";
import { ServicesItemsList } from "./services-items-list";

export function ServicesAndPricingStepCard() {
  const { backToPreviousStep, goToNextStep, markCurrentStepAsComplete } = useContext(OnboardingContext);
  const isMobile = useIsMobile();

  const continueToNextStep = () => {
    markCurrentStepAsComplete();
    goToNextStep();
  };

  return (
    <Card className="h-fit w-full gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Quais serviços você oferece?</CardTitle>
        <CardDescription className="text-sm">Começamos com os mais comuns. Ajuste preço e duração.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-start gap-4">
        <ServicesItemsList />
        {isMobile ? <NewServiceDrawer /> : <NewServiceDialog />}
      </CardContent>

      <CardFooter className="flex w-full items-center justify-between">
        <CardAction>
          <Button className="font-medium text-sm" onClick={backToPreviousStep} size="lg" type="button" variant="ghost">
            Voltar
          </Button>
        </CardAction>

        <CardAction>
          <Button className="font-medium text-sm" onClick={continueToNextStep} size="lg" type="button">
            Continuar
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
}
