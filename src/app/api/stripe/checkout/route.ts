import Stripe from "stripe";

// Lazy initialization prevents build-time crashes if keys are missing
function getStripeInstance() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not defined in environment variables.");
  }
  return new Stripe(secretKey, {
    apiVersion: "2025-02-28.acacia" as any,
  });
}

export async function POST(req: Request) {
  try {
    const stripe = getStripeInstance();
    
    // Parse incoming request body
    const body = await req.json();

    // Your Stripe checkout session logic here...
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { name: "AI Business Growth Engine Subscription" },
            unit_amount: 2900, // $29.00
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${req.headers.get("origin")}/dashboard?success=true`,
      cancel_url: `${req.headers.get("origin")}/dashboard?canceled=true`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Stripe Checkout Error:", errorMessage);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}