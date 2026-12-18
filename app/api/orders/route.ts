
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const products: Record<number, { name: string; price: number }> = {
  1: { name: "Maroon Classic Cotton Saree", price: 1499 },
  2: { name: "Peacock Blue Handloom Cotton Saree", price: 1299 },
  3: { name: "Olive Green Printed Cotton Saree", price: 1399 },
  4: { name: "Mustard Floral Cotton Saree", price: 1199 },
  5: { name: "Navy Blue Traditional Cotton Saree", price: 1599 },

  11: { name: "Royal Pink Bridal Silk Saree", price: 4999 },
  12: { name: "Dark Blue Kanchipuram Pattu Saree", price: 5999 },
  13: { name: "Emerald Green Traditional Pattu Saree", price: 4499 },
  14: { name: "Mustard Gold Bridal Pattu Saree", price: 6999 },
  15: { name: "Royal Red Festive Silk Saree", price: 3999 },

  21: { name: "Pink Georgette Saree", price: 2499 },
  22: { name: "Purple Floral Georgette Saree", price: 2199 },
  23: { name: "Light Green Party Wear Georgette Saree", price: 2799 },
  24: { name: "Orange Embroidered Georgette Saree", price: 2999 },
  25: { name: "Peacock Blue Printed Georgette Saree", price: 1899 },

  31: { name: "Mustard Embroidered Designer Saree", price: 3999 },
  32: { name: "Off White Wedding Designer Saree", price: 5499 },
  33: { name: "Bottle Green Contemporary Designer Saree", price: 4499 },
  34: { name: "Peach Bridal Designer Saree", price: 6999 },
  35: { name: "Black Party Wear Saree", price: 3299 },
};

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    // Require an authenticated customer
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please log in before placing your order." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      customer_name,
      customer_email,
      customer_phone,
      address,
      city,
      state,
      pincode,
      items,
    } = body;

    if (
      !customer_name?.trim() ||
      !customer_phone?.trim() ||
      !address?.trim() ||
      !city?.trim() ||
      !state?.trim() ||
      !pincode?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Please provide all required details." },
        { status: 400 }
      );
    }

    if (
      typeof customer_name !== "string" ||
      typeof customer_phone !== "string" ||
      typeof address !== "string" ||
      typeof city !== "string" ||
      typeof state !== "string" ||
      typeof pincode !== "string" ||
      (customer_email != null && typeof customer_email !== "string")
    ) {
      return NextResponse.json(
        { error: "Invalid customer details." },
        { status: 400 }
      );
    }

    if (items.length > 20) {
      return NextResponse.json(
        { error: "Too many different products in this order." },
        { status: 400 }
      );
    }

    let totalAmount = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = products[item.id];
      const quantity = Number(item.quantity);

      if (
        !product ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 20
      ) {
        return NextResponse.json(
          { error: "One or more cart items are invalid." },
          { status: 400 }
        );
      }

      totalAmount += product.price * quantity;

      verifiedItems.push({
        id: item.id,
        name: product.name,
        price: product.price,
        quantity,
        image: typeof item.image === "string" ? item.image : "",
      });
    }

    const orderNumber = `LS-${Date.now()}-${Math.floor(
      Math.random() * 1000
    )}`;

    const { error } = await supabase.from("orders").insert({
      user_id: user.id,
      order_number: orderNumber,
      customer_name: customer_name.trim(),
      customer_email: user.email || null,
      customer_phone: customer_phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      items: verifiedItems,
      total_amount: totalAmount,
    });

    if (error) {
      console.error("Order save error:", error);

      return NextResponse.json(
        { error: "Unable to save your order. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderNumber,
      totalAmount,
    });
  } catch (error) {
    console.error("Order API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
