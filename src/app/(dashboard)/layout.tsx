import { AppSidebar } from "@/components/app-sidebar";
import { Container } from "@/components/common/container";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="flex size-full">
        <AppSidebar />

        <SidebarInset>
          <Container>
            <div className="p-4">
              <SidebarTrigger />
              {children}
            </div>
          </Container>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
