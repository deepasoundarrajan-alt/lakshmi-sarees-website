
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import AdminLogoutButton from "@/components/AdminLogoutButton";
export const instant = false;
export default async function AdminDashboard() {
      await connection();
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: admin } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) {
    redirect("/admin/login?error=not_admin");
  }

  const { data: enquiries, error } = await supabase
    .from("contact_enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="section min-h-screen bg-surface">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1>Lakshmi Sarees Admin Dashboard</h1>
            <p className="mt-2">Welcome, {user.email}</p>
          </div>
          <AdminLogoutButton />
        </div>

        <div className="mt-10 rounded-lg border border-border bg-background p-5">
          <h2>Customer Enquiries</h2>

          <p className="mt-2">
            Total enquiries: {enquiries?.length ?? 0}
          </p>

          {error && (
            <p className="mt-4 text-red-600">
              Unable to load enquiries. Please try again.
            </p>
          )}

          {!error && enquiries?.length === 0 && (
            <p className="mt-4">No customer enquiries yet.</p>
          )}

          <div className="mt-6 space-y-5">
            {enquiries?.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-border p-4"
              >
                <h3 className="font-bold">{item.name}</h3>
                <p className="mt-2">Phone: {item.phone || "Not provided"}</p>
                <p>Email: {item.email || "Not provided"}</p>
                <p className="mt-3 whitespace-pre-wrap">{item.message}</p>
                <p className="mt-3 text-sm text-muted-foreground">
                  Received: {new Date(item.created_at).toLocaleString("en-IN")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
