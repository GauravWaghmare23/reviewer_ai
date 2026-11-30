import { requireAuth } from "@/utils/auth-utils";
import Logout from "@/module/auth/logout";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

async function DashboardContent() {
  const session = await requireAuth();

  return (
    <main className="min-h-screen bg-zinc-950 p-10 text-white">
      <h1 className="text-3xl font-bold">
        Welcome to Reviewer AI
      </h1>

      <p className="mt-3 text-zinc-400">
        Logged in as {session.user.name}
      </p>

      <Logout>
        <Button variant="destructive" className="mt-6">
          Logout
        </Button>
      </Logout>
    </main>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <DashboardContent />
    </Suspense>
  );
}