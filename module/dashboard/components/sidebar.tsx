"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTheme } from "next-themes";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useSession } from "@/lib/auth-client";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { LogOut, Sun, Moon, Monitor } from "lucide-react";
import Logout from "@/module/auth/logout";

const DashboardSidebar = () => {
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const navigationItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
    },
    {
      title: "Repository",
      url: "/dashboard/repository",
    },
    {
      title: "Reviews",
      url: "/dashboard/reviews",
    },
    {
      title: "Subscription",
      url: "/dashboard/subscription",
    },
    {
      title: "Settings",
      url: "/dashboard/settings",
    },
  ];

  const isActive = (url: string) => {
    return pathname === url || pathname.startsWith(`${url}/`);
  };

  if (!mounted || !session) return null;

  const user = session.user;
  const username = user.name || "Guest";
  const email = user.email || "";

  const userInitial = username
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <Sidebar>
      {/* Sidebar Header */}
      <SidebarHeader className="gap-4 p-4">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white shadow-sm">
            <SiGithub size={20} />
          </div>

          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-semibold tracking-tight">
              Connected account
            </p>

            <p className="truncate text-xs text-muted-foreground">
              @{username}
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/* Sidebar Navigation */}
      <SidebarContent className="px-3 py-2">
        <div className="px-3 py-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Menu
          </p>
        </div>

        <SidebarMenu className="gap-1">
          {navigationItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <Link
                href={item.url}
                className={`flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  isActive(item.url)
                    ? "bg-violet-500/10 text-violet-600 dark:text-violet-400"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <span>{item.title}</span>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      {/* Sidebar Footer */}
      <SidebarFooter className="p-3">
        <SidebarSeparator />

        {/* User Details */}
        <div className="flex items-center gap-3 overflow-hidden px-2 py-2">
          <Avatar className="size-9 shrink-0">
            <AvatarImage src={user.image || undefined} alt={username} />

            <AvatarFallback className="bg-violet-500/10 text-sm font-semibold text-violet-600 dark:text-violet-400">
              {userInitial}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-medium">{username}</p>

            <p className="truncate text-xs text-muted-foreground">{email}</p>
          </div>
        </div>

        {/* Theme Dropdown */}

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                {theme === "dark" ? (
                  <Moon className="size-4 shrink-0" />
                ) : theme === "light" ? (
                  <Sun className="size-4 shrink-0" />
                ) : (
                  <Monitor className="size-4 shrink-0" />
                )}

                <span className="group-data-[collapsible=icon]:hidden">
                  Appearance
                </span>
              </button>
            }
          />

          <DropdownMenuContent side="top" align="start" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Choose theme</DropdownMenuLabel>
              <DropdownMenuSeparator />

              <DropdownMenuRadioGroup
                value={theme ?? "system"}
                onValueChange={setTheme}
              >
                <DropdownMenuRadioItem value="light">
                  <Sun className="mr-2 size-4" />
                  Light
                </DropdownMenuRadioItem>

                <DropdownMenuRadioItem value="dark">
                  <Moon className="mr-2 size-4" />
                  Dark
                </DropdownMenuRadioItem>

                <DropdownMenuRadioItem value="system">
                  <Monitor className="mr-2 size-4" />
                  System
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Logout */}
        <Logout>
          <span className="flex h-9 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
            <LogOut className="size-4 shrink-0" />

            <span className="group-data-[collapsible=icon]:hidden">Logout</span>
          </span>
        </Logout>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
