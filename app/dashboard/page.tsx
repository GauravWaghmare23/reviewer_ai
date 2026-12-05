
import { requireAuth } from "@/utils/auth-utils";
import Logout from "@/module/auth/logout";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

async function DashboardContent() {
  const session = await requireAuth();

  return (
    <main>
      Dasboard
    </main>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-muted-foreground">Loading dashboard...</p>}>
      <DashboardContent />
    </Suspense>
  );
}
