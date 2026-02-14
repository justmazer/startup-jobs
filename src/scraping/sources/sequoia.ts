import type { ScrapedCompany } from "../types";

export async function scrapeSequoiaPortfolio(): Promise<ScrapedCompany[]> {
  try {
    const res = await fetch(
      "https://www.sequoiacap.com/wp-admin/admin-ajax.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          action: "facetwp_refresh",
          data: JSON.stringify({
            facets: {},
            template: "companies",
            paged: 1,
            per_page: 100,
          }),
        }),
        next: { revalidate: 0 },
      }
    );

    if (!res.ok) {
      throw new Error(`Sequoia fetch error: ${res.status}`);
    }

    const data = await res.json();
    const html = data.template || "";

    // Parse company cards from HTML
    const companies: ScrapedCompany[] = [];
    const cardRegex =
      /<a[^>]*href="([^"]*)"[^>]*class="[^"]*company-card[^"]*"[^>]*>[\s\S]*?<h3[^>]*>(.*?)<\/h3>[\s\S]*?<p[^>]*>(.*?)<\/p>/g;

    let match;
    while ((match = cardRegex.exec(html)) !== null) {
      const website = match[1];
      const name = match[2].replace(/<[^>]+>/g, "").trim();
      const description = match[3].replace(/<[^>]+>/g, "").trim();

      if (name) {
        companies.push({
          name,
          slug: name
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, "")
            .replace(/\s+/g, "-"),
          description,
          website,
        });
      }
    }

    return companies;
  } catch (err) {
    console.error("Sequoia scrape error:", err);
    return [];
  }
}
