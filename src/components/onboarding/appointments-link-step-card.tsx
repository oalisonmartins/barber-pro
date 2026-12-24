"use client";

import { useRouter } from "next/navigation";
import { useContext } from "react";
import { OnboardingContext } from "@/contexts/onboarding";
import { Input } from "../input";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";

export function AppointmentsLinkStepCard() {
  const router = useRouter();
  const { backToPreviousStep, markCurrentStepAsComplete } = useContext(OnboardingContext);

  const goToPanel = () => {
    markCurrentStepAsComplete();
    router.replace("/panel");
  };

  return (
    <Card className="h-fit w-full gap-5">
      <CardHeader>
        <CardTitle className="text-xl">Compartilhe seu link de agendamento</CardTitle>
        <CardDescription className="text-sm">Coloque na bio do Instagram e no status do WhatsApp.</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-start gap-4">
        <div className="flex w-full items-center gap-2">
          <Input
            className="flex-1"
            id="appointment-link"
            name="appointment-link"
            placeholder="Link de agendamento"
            value="barberpro.app/navalha"
          />
          <Button size="lg" variant="secondary">
            Copiar
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button size="lg" type="button" variant="secondary">
            Baixar QR Code
          </Button>
          <Button size="lg" type="button" variant="secondary">
            Ver como o cliente
          </Button>
        </div>
      </CardContent>

      <CardFooter className="flex w-full items-center justify-between">
        <CardAction>
          <Button className="font-medium text-sm" onClick={backToPreviousStep} size="lg" type="button" variant="ghost">
            Voltar
          </Button>
        </CardAction>

        <CardAction>
          <Button className="font-medium text-sm" onClick={goToPanel} size="lg" type="button">
            Ir para o painel
          </Button>
        </CardAction>
      </CardFooter>
    </Card>
  );
}
