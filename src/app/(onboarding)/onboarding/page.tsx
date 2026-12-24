import { OnboardingStepItemCard } from "@/components/onboarding/onboarding-step-item-card";
import { OnboardingStepsItems } from "@/components/onboarding/onboarding-steps-items";
import { OnboardingStepProgress } from "@/components/onboarding/onboarding-steps-progres";

export default function Onboarding() {
  return (
    <article className="grid w-full max-w-270 grid-cols-1 gap-8 md:grid-cols-2">
      <div className="flex w-full flex-col gap-4.5">
        <header className="flex flex-col gap-5">
          <div className="space-y-1">
            <h1 className="font-semibold text-[28px] text-foreground">Vamos deixar tudo pronto</h1>
          </div>
        </header>

        <OnboardingStepsItems />
        <OnboardingStepProgress />
      </div>

      <OnboardingStepItemCard />
    </article>
  );
}
