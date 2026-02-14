import { NextRequest, NextResponse } from "next/server";
import { runFullScrape } from "@/scraping/orchestrator";

export const maxDuration = 300;

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  const expectedToken = `Bearer ${process.env.CRON_SECRET}`;

  if (authHeader !== expectedToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await runFullScrape();
    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (err) {
    console.error("Cron scrape error:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
