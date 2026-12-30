"use client";

import { ChevronRight, Scissors } from "lucide-react";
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
import { APP_ROUTES } from "@/constants/app-routes";
import { SidebarItemButton } from "./sidebar-item-button";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="inset">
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
            <SidebarMenu className="space-y-1.5">
              {APP_ROUTES.main.map((route) => (
                <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Gestão</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {APP_ROUTES.management.map((route) => (
                <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Conta</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="space-y-1.5">
              {APP_ROUTES.account.map((route) => (
                <SidebarItemButton href={route.href} icon={route.icon} key={route.href} label={route.label} />
              ))}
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
