import { NextResponse } from "next/server";
import { db } from "../../../../server/db";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password, businessName, industry } = await req.json();

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Organization, User, Business, and Free Subscription sequentially
    const organization = await db.organization.create({
      data: { name: name + "'s Organization" },
    });

    const user = await db.user.create({
      data: {
        email,
        password: hashedPassword,
        organizationId: organization.id,
        role: "OWNER",
      },
    });

    const business = await db.business.create({
      data: {
        name: businessName || "My Business",
        industry: industry || "SaaS",
        model: "B2B",
        organizationId: organization.id,
      },
    });

    const subscription = await db.subscription.create({
      data: {
        organizationId: organization.id,
        plan: "FREE",
        status: "ACTIVE",
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    });

    return NextResponse.json({ 
      success: true, 
      userId: user.id, 
      businessId: business.id, 
      subscriptionId: subscription.id 
    }, { status: 201 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}