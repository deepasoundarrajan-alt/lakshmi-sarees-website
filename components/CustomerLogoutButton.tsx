
"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function CustomerLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Unable to log out. Please try again.");
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="mt-6 flex justify-center">
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-md bg-[#810c1b] px-8 py-3 font-semibold text-white shadow-md hover:bg-[#4b0713]"
      >
        Logout
      </button>
    </div>
  );
}
