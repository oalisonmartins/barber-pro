import { OnboardingContextProvider } from "@/contexts/onboarding";

interface OnboardingLayoutProps {
  children: React.ReactNode;
}

export default function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return <OnboardingContextProvider>{children}</OnboardingContextProvider>;
}
