"use client";

import { Plus } from "lucide-react";
import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { Input } from "../input";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { Checkbox } from "../ui/checkbox";

export function ServicesAndPricingStepCard() {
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
        <CardTitle className="text-xl">Quais serviços você oferece?</CardTitle>
        <CardDescription className="text-sm">Começamos com os mais comuns. Ajuste preço e duração.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-4">
          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex flex-1 items-center gap-3">
                <Checkbox className="size-5" id="haircut" />
                <label className="text-foreground text-sm" htmlFor="haircut">
                  Corte
                </label>
              </div>

              <div className="flex w-1/2 justify-end gap-3">
                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="price">
                    Preço (R$)
                  </label>
                  <Input id="price" name="price" placeholder="Ex.: R$40,00" type="number" value={40} />
                </div>

                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="duration">
                    Duração (min)
                  </label>
                  <Input placeholder="Ex.: 30min" type="number" value={30} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex flex-1 items-center gap-3">
                <Checkbox className="size-5" id="beard" />
                <label className="text-foreground text-sm" htmlFor="beard">
                  Barba
                </label>
              </div>

              <div className="flex w-1/2 justify-end gap-3">
                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="price">
                    Preço (R$)
                  </label>
                  <Input id="price" name="price" placeholder="Ex.: R$40,00" type="number" value={35} />
                </div>

                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="duration">
                    Duração (min)
                  </label>
                  <Input placeholder="Ex.: 30min" type="number" value={25} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex flex-1 items-center gap-3">
                <Checkbox className="size-5" id="haircut-and-beard" />
                <label className="text-foreground text-sm" htmlFor="haircut-and-beard">
                  Corte + Barba
                </label>
              </div>

              <div className="flex w-1/2 justify-end gap-3">
                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="price">
                    Preço (R$)
                  </label>
                  <Input id="price" name="price" placeholder="Ex.: R$40,00" type="number" value={70} />
                </div>

                <div className="flex flex-col gap-0.5">
                  <label className="font-medium text-foreground text-sm" htmlFor="duration">
                    Duração (min)
                  </label>
                  <Input placeholder="Ex.: 30min" type="number" value={60} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Button className="gap-2" size="lg" variant="ghost">
          <Plus className="size-4" />
          Adicionar outro
        </Button>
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
