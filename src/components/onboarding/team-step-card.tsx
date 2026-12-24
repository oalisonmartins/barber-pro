"use client";

import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { Input } from "../input";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";

export function TeamStepCard() {
  const { backToPreviousStep, goToNextStep, markCurrentStepAsComplete, markStepAsIncomplete, currentStep } =
    useContext(OnboardingContext);

  const continueToNextStep = () => {
    markCurrentStepAsComplete();
    goToNextStep();
  };

  const returnToPreviousStep = () => {
    markStepAsIncomplete(currentStep.index);
    backToPreviousStep();
  };

  return (
    <Card className="h-fit w-full gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Quem atende com você?</CardTitle>
        <CardDescription className="text-sm">
          Cada profissional recebe um convite para ver a própria agenda.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-start gap-4">
        <div className="flex w-full items-center gap-2">
          <Input className="flex-1" id="email-or-whatsapp" name="email-or-whatsapp" placeholder="E-mail ou WhatsApp" />
          <Button size="lg" variant="secondary">
            Convidar
          </Button>
        </div>

        <div className="w-full space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-8 items-center justify-center rounded-full border border-primary bg-primary/15 font-semibold text-primary text-xs">
                RM
              </div>
              <p className="text-foreground text-sm">Rafael Martins (você)</p>
            </div>

            <Badge variant="outline">Proprietário</Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex size-8 items-center justify-center rounded-full border border-indigo-400 bg-indigo-400/15 font-semibold text-indigo-400 text-xs">
                DC
              </div>
              <p className="text-foreground text-sm">diego@email.com</p>
            </div>

            <Badge>Convite enviado</Badge>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex w-full items-center justify-between">
        <CardAction>
          <Button
            className="font-medium text-sm"
            onClick={returnToPreviousStep}
            size="lg"
            type="button"
            variant="ghost"
          >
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
