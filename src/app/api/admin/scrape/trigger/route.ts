import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { runFullScrape } from "@/scraping/orchestrator";

export const maxDuration = 300;

export async function POST() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await runFullScrape();
    return NextResponse.json({ success: true, ...result });
  } catch (err) {
    console.error("Manual scrape error:", err);
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
