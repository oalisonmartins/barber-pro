import { AppSidebar } from "@/components/app-sidebar";
import { Container } from "@/components/common/container";
import { PanelBreadcrumb } from "@/components/panel-breadcrumb";
import { Separator } from "@/components/ui/separator";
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
              <header className="flex items-center gap-1 lg:gap-2">
                <SidebarTrigger />
                <Separator className="mx-2 data-vertical:h-4" orientation="vertical" />
                <PanelBreadcrumb />
              </header>

              {children}
            </div>
          </Container>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
