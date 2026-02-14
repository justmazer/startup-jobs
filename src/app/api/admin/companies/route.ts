import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { companies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { z } from "zod";
import slugify from "slugify";

const createCompanySchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  website: z.string().url().optional(),
  stage: z.string().optional(),
  hqLocation: z.string().optional(),
  leverSlug: z.string().optional(),
  greenhouseSlug: z.string().optional(),
});

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allCompanies = await db
    .select()
    .from(companies)
    .orderBy(desc(companies.activeJobCount));

  return NextResponse.json(allCompanies);
}

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const data = createCompanySchema.parse(body);

    const slug = slugify(data.name, { lower: true, strict: true });

    const [created] = await db
      .insert(companies)
      .values({
        name: data.name,
        slug,
        description: data.description,
        website: data.website,
        stage: (data.stage as typeof companies.stage.enumValues[number]) || "unknown",
        hqLocation: data.hqLocation,
        leverSlug: data.leverSlug,
        greenhouseSlug: data.greenhouseSlug,
        logoUrl: data.website
          ? `https://logo.clearbit.com/${new URL(data.website).hostname}`
          : null,
      })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0].message },
        { status: 400 }
      );
    }
    console.error("Create company error:", err);
    return NextResponse.json(
      { error: "Failed to create company" },
      { status: 500 }
    );
  }
}
