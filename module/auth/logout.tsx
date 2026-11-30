"use client";

import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const Logout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  return (
    <span
      onClick={() =>
        signOut({
          fetchOptions: {
            onSuccess: () => router.push("/login"),
          },
        })
      }
    >
      {children}
    </span>
  );
};

export default Logout;