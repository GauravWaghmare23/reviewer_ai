import LoginUI from "@/module/auth/components/login-ui";
import { requireUnAuth } from "@/utils/auth-utils";
import { Suspense } from "react";

async function LoginContent() {
  await requireUnAuth();

  return <LoginUI />;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading login...</div>}>
      <LoginContent />
    </Suspense>
  );
}