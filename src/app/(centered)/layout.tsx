import { Container } from "@/components/common/container";
import { Header } from "@/components/common/header";

interface CenteredLayoutProps {
  children: React.ReactNode;
}

export default function CenteredLayout({ children }: CenteredLayoutProps) {
  return (
    <Container>
      <Header />
      <div className="flex flex-1 items-center justify-center p-4">{children}</div>
    </Container>
  );
}
