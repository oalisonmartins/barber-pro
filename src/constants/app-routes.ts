import {
  CalendarIcon,
  LayoutDashboardIcon,
  Repeat2Icon,
  ScissorsIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react";

export const APP_ROUTES = {
  main: [
    {
      label: "Visão geral",
      href: "/overview",
      icon: LayoutDashboardIcon,
    },
    {
      label: "Agendamentos",
      href: "/appointments",
      icon: CalendarIcon,
    },
    {
      label: "Clientes",
      href: "/customers",
      icon: UsersIcon,
    },
  ],
  management: [
    {
      label: "Serviços",
      href: "/services",
      icon: ScissorsIcon,
    },
    {
      label: "Equipe",
      href: "/team",
      icon: UserIcon,
    },
    {
      label: "Financeiro",
      href: "/financial",
      icon: WalletIcon,
    },
    {
      label: "Clube de assinatura",
      href: "/subscriptions",
      icon: Repeat2Icon,
    },
  ],
  account: [
    {
      label: "Configurações",
      href: "/settings",
      icon: SettingsIcon,
    },
  ],
} as const;
