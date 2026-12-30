"use client";

import { ArrowDown, ArrowUp, Calendar, CornerDownLeft, Scissors, Search, UserRoundPlus } from "lucide-react";
import { useState } from "react";
import { APP_ROUTES } from "@/constants/app-routes";
import { Button } from "./ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "./ui/command";
import { Kbd, KbdGroup } from "./ui/kbd";
import { SidebarMenuButton } from "./ui/sidebar";

export function SidebarSearchButton() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  return (
    <>
      <Button
        className="justify-between group-data-[collapsible=icon]:justify-center"
        render={
          <SidebarMenuButton onClick={() => setIsCommandOpen(true)}>
            <div className="flex items-center gap-2">
              <Search className="size-4" />
              <span className="text-muted-foreground group-data-[collapsible=icon]:hidden">Buscar...</span>
            </div>

            <Kbd className="group-data-[collapsible=icon]:hidden" data-icon="inline-end">
              ⌘ K
            </Kbd>
          </SidebarMenuButton>
        }
        variant="outline"
      />

      <CommandDialog onOpenChange={setIsCommandOpen} open={isCommandOpen}>
        <Command>
          <CommandInput placeholder="Buscar clientes, serviços ou páginas..." />

          <CommandList>
            <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>

            <CommandGroup heading="Ações rápidas">
              <CommandItem>
                <Calendar className="size-4" />
                Novo agendamento
              </CommandItem>

              <CommandItem>
                <Scissors className="size-4" />
                Novo serviço
              </CommandItem>

              <CommandItem>
                <UserRoundPlus className="size-4" />
                Cadastrar cliente
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Páginas">
              <CommandGroup heading="Principal">
                {APP_ROUTES.main.map((route) => (
                  <CommandItem key={route.href}>
                    <route.icon className="size-4" />
                    {route.label}
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandGroup heading="Gestão">
                {APP_ROUTES.management.map((route) => (
                  <CommandItem key={route.href}>
                    <route.icon className="size-4" />
                    {route.label}
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandGroup heading="Conta">
                {APP_ROUTES.account.map((route) => (
                  <CommandItem key={route.href}>
                    <route.icon className="size-4" />
                    {route.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandGroup>
          </CommandList>

          <footer className="hidden items-center gap-5 border-t px-4 py-3 text-muted-foreground text-xs md:flex">
            <div className="flex items-center gap-2">
              <KbdGroup>
                <Kbd>
                  <ArrowUp />
                </Kbd>
                <Kbd>
                  <ArrowDown />
                </Kbd>
              </KbdGroup>
              Navegar
            </div>

            <div className="flex items-center gap-2">
              <Kbd>
                <CornerDownLeft />
              </Kbd>
              Abrir
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Kbd>Esc</Kbd>
              Fechar
            </div>
          </footer>
        </Command>
      </CommandDialog>
    </>
  );
}
