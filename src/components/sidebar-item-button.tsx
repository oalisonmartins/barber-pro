"use client";

import type { LucideProps } from "lucide-react";
import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";

interface SidebarItemButtonProps extends LinkProps {
  icon: React.ElementType<LucideProps>;
  label: string;
}

export function SidebarItemButton({ href, label, icon: Icon }: SidebarItemButtonProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isActive}
        render={
          <Link href={href}>
            <Icon className={cn("size-4", isActive && "text-primary")} /> {label}
          </Link>
        }
      />
    </SidebarMenuItem>
  );
}
