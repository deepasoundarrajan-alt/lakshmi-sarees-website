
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

  // Fetch customer enquiries
  const { data: enquiries, error: enquiryError } = await supabase
    .from("contact_enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  // Fetch customer orders
  const { data: orders, error: orderError } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  const totalOrders = orders?.length ?? 0;

  const totalOrderValue = (orders ?? []).reduce(
    (total, order) => total + Number(order.total_amount || 0),
    0
  );

  const totalEnquiries = enquiries?.length ?? 0;

  const formatPrice = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  return (
    <main className="section min-h-screen bg-surface">
      <div className="wrap">

        {/* Dashboard Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#a36a2b]">
              LAKSHMI SAREES
            </p>

            <h1 className="mt-2">
              Admin Dashboard
            </h1>

            <p className="mt-2">
              Welcome, {user.email}
            </p>
          </div>

          <AdminLogoutButton />
        </div>

        {/* Dashboard Statistics */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm text-muted-foreground">
              Total Orders
            </p>

            <p className="mt-3 text-3xl font-bold text-[#810c1b]">
              {totalOrders}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm text-muted-foreground">
              Total Demo Order Value
            </p>

            <p className="mt-3 text-3xl font-bold text-[#810c1b]">
              {formatPrice(totalOrderValue)}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-background p-6">
            <p className="text-sm text-muted-foreground">
              Customer Enquiries
            </p>

            <p className="mt-3 text-3xl font-bold text-[#810c1b]">
              {totalEnquiries}
            </p>
          </div>

        </div>

        {/* Order Management */}
        <section className="mt-12 rounded-xl border border-border bg-background p-6">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2>Customer Orders</h2>

            <span className="rounded-full bg-[#fff1df] px-4 py-2 text-sm font-semibold text-[#810c1b]">
              {totalOrders} Orders
            </span>
          </div>

          {orderError && (
            <p className="mt-5 text-red-600">
              Unable to load orders. Please try again.
            </p>
          )}

          {!orderError && totalOrders === 0 && (
            <p className="mt-5 text-muted-foreground">
              No customer orders yet.
            </p>
          )}

          <div className="mt-6 space-y-6">

            {orders?.map((order) => {
              const orderItems = Array.isArray(order.items)
                ? order.items
                : [];

              return (
                <article
                  key={order.id}
                  className="rounded-xl border border-border p-5"
                >

                  {/* Order Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">

                    <div>
                      <p className="text-xs font-semibold tracking-wider text-muted-foreground">
                        ORDER NUMBER
                      </p>

                      <h3 className="mt-1 break-all font-bold text-[#810c1b]">
                        {order.order_number}
                      </h3>

                      <p className="mt-2 text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#fff1df] px-4 py-2 text-sm font-semibold text-[#810c1b]">
                      {order.order_status}
                    </span>

                  </div>

                  <div className="my-5 border-t border-border" />

                  {/* Customer Details */}
                  <h4 className="font-bold">Customer Details</h4>

                  <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">

                    <p>
                      <strong>Name:</strong> {order.customer_name}
                    </p>

                    <p>
                      <strong>Phone:</strong> {order.customer_phone}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {order.customer_email || "Not provided"}
                    </p>

                    <p>
                      <strong>Payment:</strong> {order.payment_method}
                    </p>

                  </div>

                  <div className="mt-3 text-sm">
                    <strong>Delivery Address:</strong>

                    <p className="mt-1 text-muted-foreground">
                      {order.address}, {order.city}, {order.state} - {order.pincode}
                    </p>
                  </div>

                  {/* Ordered Products */}
                  <div className="my-5 border-t border-border" />

                  <h4 className="font-bold">Products Ordered</h4>

                  <div className="mt-4 space-y-3">

                    {orderItems.map((item: {
  id: number;
  name: string;
  quantity: number;
  price: number;
}, index: number) => (
                      <div
                        key={`${order.id}-${item.id}-${index}`}
                        className="flex flex-wrap justify-between gap-3 rounded-lg bg-surface p-4"
                      >

                        <div>
                          <p className="font-semibold">
                            {item.name}
                          </p>

                          <p className="mt-1 text-sm text-muted-foreground">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="font-semibold text-[#810c1b]">
                          {formatPrice(Number(item.price) * Number(item.quantity))}
                        </p>

                      </div>
                    ))}

                  </div>

                  {/* Order Total */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">

                    <div>
                      <p className="text-sm text-muted-foreground">
                        Payment Status: {order.payment_status}
                      </p>
                    </div>

                    <p className="text-xl font-bold text-[#810c1b]">
                      Total: {formatPrice(Number(order.total_amount))}
                    </p>

                  </div>

                </article>
              );
            })}

          </div>
        </section>

        {/* Customer Enquiries */}
        <section className="mt-12 rounded-xl border border-border bg-background p-6">

          <h2>Customer Enquiries</h2>

          <p className="mt-2">
            Total enquiries: {totalEnquiries}
          </p>

          {enquiryError && (
            <p className="mt-4 text-red-600">
              Unable to load enquiries. Please try again.
            </p>
          )}

          {!enquiryError && totalEnquiries === 0 && (
            <p className="mt-4">
              No customer enquiries yet.
            </p>
          )}

          <div className="mt-6 space-y-5">

            {enquiries?.map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-border p-4"
              >
                <h3 className="font-bold">{item.name}</h3>

                <p className="mt-2">
                  Phone: {item.phone || "Not provided"}
                </p>

                <p>
                  Email: {item.email || "Not provided"}
                </p>

                <p className="mt-3 whitespace-pre-wrap">
                  {item.message}
                </p>

                <p className="mt-3 text-sm text-muted-foreground">
                  Received:{" "}
                  {new Date(item.created_at).toLocaleString("en-IN")}
                </p>

              </article>
            ))}

          </div>
        </section>

      </div>
    </main>
  );
}
