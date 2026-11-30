import React from "react";
import DashboardSidebar from "@/module/dashboard/components/sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />

      <SidebarInset className="min-w-0 bg-zinc-950">
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-zinc-800 bg-zinc-950/90 px-4 backdrop-blur-md md:px-6">
          <SidebarTrigger className="-ml-1 text-zinc-400 hover:text-white" />
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-sm font-semibold tracking-wide text-zinc-100">
              Reviewer Dashboard
            </h1>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;