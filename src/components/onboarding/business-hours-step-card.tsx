"use client";

import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { Input } from "../input";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";

export function BusinessHoursStepCard() {
  const { goToNextStep, markCurrentStepAsComplete } = useContext(OnboardingContext);

  const continueToNextStep = () => {
    markCurrentStepAsComplete();
    goToNextStep();
  };

  return (
    <Card className="h-fit w-full gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Quando a barbearia abre?</CardTitle>
        <CardDescription className="text-sm">Dá para ajustar dia a dia depois.</CardDescription>
      </CardHeader>

      <CardContent>
        <form className="space-y-5">
          <div className="space-y-1">
            <div>
              <label className="font-medium text-sm" htmlFor="open-days">
                Dias de funcionamento
              </label>
            </div>

            <ToggleGroup className="w-full flex-wrap" id="open-days" multiple variant="outline">
              <ToggleGroupItem aria-label="Toggle monday" value="monday">
                Seg
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle tuesday" value="tuesday">
                Ter
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle wednesday" value="wednesday">
                Qua
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle thursday" value="thursday">
                Qui
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle friday" value="friday">
                Sex
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle saturday" value="saturday">
                Sáb
              </ToggleGroupItem>
              <ToggleGroupItem aria-label="Toggle sunday" value="sunday">
                Dom
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <div>
                <label className="font-medium text-sm" htmlFor="opensat">
                  Abre às
                </label>
              </div>

              <Input id="opensat" name="opensat" placeholder="Ex.: 09:00h" type="number" />
            </div>

            <div className="space-y-1">
              <div>
                <label className="font-medium text-sm" htmlFor="closesat">
                  Fecha às
                </label>
              </div>

              <Input id="closesat" name="closesat" placeholder="Ex.: 21:00h" type="number" />
            </div>
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex w-full items-center justify-end">
        <CardAction>
          <Button className="font-medium text-sm" onClick={continueToNextStep} size="lg" type="button">
            Continuar
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
}
