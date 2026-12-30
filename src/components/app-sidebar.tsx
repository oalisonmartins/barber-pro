"use client";

import {
  Calendar,
  ChevronRight,
  LayoutDashboard,
  Repeat2,
  Scissors,
  Settings,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { SidebarSearchButton } from "@/components/sidebar-search-button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SidebarItemButton } from "./sidebar-item-button";

export const appRoutes = {
  main: [
    {
      label: "Visão geral",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Agendamentos",
      href: "/appointments",
      icon: Calendar,
    },
    {
      label: "Clientes",
      href: "/customers",
      icon: Users,
    },
  ],
  management: [
    {
      label: "Serviços",
      href: "/services",
      icon: Scissors,
    },
    {
      label: "Equipe",
      href: "/team",
      icon: User,
    },
    {
      label: "Financeiro",
      href: "/financial",
      icon: Wallet,
    },
    {
      label: "Clube de assinatura",
      href: "/subscriptions",
      icon: Repeat2,
    },
  ],
  account: [
    {
      label: "Configurações",
      href: "/settings",
      icon: Settings,
    },
  ],
};

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="flex items-center gap-2.5 data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground group-data-[collapsible=icon]:justify-center"
              size="lg"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary group-data-[collapsible=icon]:size-7">
                <Scissors className="size-4 text-primary-foreground" />
              </div>

              <div className="group-data-[collapsible=icon]:hidden">
                <b className="text-sm">Barbearia Navalha</b>
                <p className="text-muted-foreground text-xs">Plano Premium</p>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarSearchButton />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Principal</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                {appRoutes.main.map((route) => (
                  <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
                ))}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Gestão</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                {appRoutes.management.map((route) => (
                  <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
                ))}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Conta</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                {appRoutes.account.map((route) => (
                  <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
                ))}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="group-data-[collapsible=icon]:justify-center" size="lg">
              <div className="flex size-7 items-center justify-center rounded-full border border-ring bg-primary/15 font-semibold text-primary text-xs">
                RM
              </div>

              <div className="group-data-[collapsible=icon]:hidden">
                <b className="text-sm">Rafael Martins</b>
                <p className="text-muted-foreground text-xs">Minha conta</p>
              </div>

              <ChevronRight className="ml-auto size-5 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
