import { NextResponse } from "next/server";
import { db } from "@/server/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      businessId,
      website, 
      monthlyRevenue, 
      monthlyExpenses, 
      customerCount, 
      primaryGoal, 
      biggestChallenge 
    } = body;

    let business;

    if (businessId) {
      business = await db.business.findUnique({ where: { id: businessId } });
    }

    if (!business) {
      business = await db.business.findFirst({
        orderBy: { updatedAt: "desc" },
      });
    }

    if (!business) {
      let org = await db.organization.findFirst();
      if (!org) {
        org = await db.organization.create({
          data: { name: "My Organization" },
        });
      }
      business = await db.business.create({
        data: {
          organizationId: org.id,
          name: "My Business",
          industry: "SaaS",
        },
      });
    }

    const updatedBusiness = await db.business.update({
      where: { id: business.id },
      data: {
        website: website || null,
        monthlyRevenue: monthlyRevenue ? Number(monthlyRevenue) : 0,
        monthlyExpenses: monthlyExpenses ? Number(monthlyExpenses) : 0,
        customerCount: customerCount ? parseInt(customerCount, 10) : 0,
        primaryGoal: primaryGoal || null,
        biggestChallenge: biggestChallenge || null,
      },
    });

    return NextResponse.json({ success: true, business: updatedBusiness });
  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}