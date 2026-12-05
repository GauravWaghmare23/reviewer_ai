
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

      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-md md:px-6">
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
          <div className="flex flex-1 items-center justify-between">
            <h1 className="text-sm font-semibold tracking-wide text-foreground">
              Reviewer Dashboard
            </h1>
          </div>
        </header>

        <main className="flex-1 bg-background p-4 text-foreground md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default DashboardLayout;
