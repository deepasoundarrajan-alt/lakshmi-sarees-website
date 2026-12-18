
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { Suspense } from "react";

type Order = {
  id: number;
  order_number: string;
  created_at: string;
  customer_name: string | null;
  customer_phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  items: {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image?: string;
  }[];
  total_amount: number;
  order_status: string | null;
  payment_status: string | null;
};

function OrdersLoading() {
  return (
    <main className="wrap py-16 text-center">
      <p className="text-[#810c1b]">Loading your orders...</p>
    </main>
  );
}

async function CustomerOrdersContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/account/orders");
  }

  const { data: orders, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, created_at, customer_name, customer_phone, address, city, state, pincode, items, total_amount, order_status, payment_status"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Customer orders error:", error);
  }

  const customerOrders = (orders || []) as Order[];

  return (
    <main className="wrap min-h-screen py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Link
            href="/account"
            className="text-sm font-semibold text-[#810c1b] hover:underline"
          >
            ← Back to My Account
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-[#4b0713]">
            My Orders
          </h1>

          <p className="mt-2 text-gray-600">
            View your order history and delivery details.
          </p>
        </div>

        {customerOrders.length === 0 ? (
          <div className="rounded-xl border border-[#eadfce] bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-[#4b0713]">
              No orders yet
            </h2>

            <p className="mt-2 text-gray-600">
              Your orders will appear here once you place an order.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-md bg-[#810c1b] px-6 py-3 font-semibold text-white hover:bg-[#4b0713]"
            >
              Explore Sarees
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {customerOrders.map((order) => {
              const deliveryAddress = [
                order.address,
                order.city,
                order.state,
                order.pincode ? `PIN: ${order.pincode}` : null,
              ]
                .filter(Boolean)
                .join(", ");

              return (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#eadfce] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eee5d9] pb-4">
                    <div>
                      <p className="text-sm text-gray-500">Order Number</p>
                      <h2 className="mt-1 text-lg font-bold text-[#810c1b]">
                        {order.order_number}
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>

                    <div className="text-sm">
                      <p>
                        <span className="font-semibold">Order Status:</span>{" "}
                        {order.order_status || "Processing"}
                      </p>
                      <p className="mt-2">
                        <span className="font-semibold">Payment Status:</span>{" "}
                        {order.payment_status || "Pending"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h3 className="font-semibold text-[#4b0713]">
                      Items Ordered
                    </h3>

                    <div className="mt-3 space-y-3">
                      {order.items?.map((item, index) => (
                        <div
                          key={`${item.id}-${index}`}
                          className="flex justify-between gap-4 text-sm"
                        >
                          <div>
                            <p className="font-medium text-gray-800">
                              {item.name}
                            </p>
                            <p className="text-gray-500">
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <p className="font-medium text-gray-800">
                            ₹
                            {(
                              item.price * item.quantity
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 rounded-lg bg-[#fffaf4] p-4">
                    <h3 className="font-semibold text-[#4b0713]">
                      Delivery Details
                    </h3>

                    <p className="mt-2 text-sm font-medium text-gray-800">
                      {order.customer_name || "Customer"}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      Phone: {order.customer_phone || "Not provided"}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {deliveryAddress || "Address not available"}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-between border-t border-[#eee5d9] pt-4">
                    <span className="font-semibold text-gray-700">
                      Order Total
                    </span>

                    <span className="text-xl font-bold text-[#810c1b]">
                      ₹
                      {Number(order.total_amount).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default function CustomerOrdersPage() {
  return (
    <Suspense fallback={<OrdersLoading />}>
      <CustomerOrdersContent />
    </Suspense>
  );
}
