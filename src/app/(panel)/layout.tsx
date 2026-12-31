import { AppSidebar } from "@/components/app-sidebar";
import { PanelBreadcrumb } from "@/components/panel-breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        <div className="space-y-4 p-4">
          <header className="flex items-center gap-1 lg:gap-2">
            <SidebarTrigger />
            <Separator className="mx-2 data-vertical:h-4" orientation="vertical" />
            <PanelBreadcrumb />
          </header>

          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
