export const dynamic = "force-dynamic";

import { isMockMode } from "@/db/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Briefcase, Users, Clock } from "lucide-react";

async function getStats() {
  if (isMockMode()) {
    return {
      companyCount: 24,
      activeJobCount: 1347,
      recentJobCount: 42,
      subscriberCount: 156,
      lastScrape: {
        source: "greenhouse",
        status: "success",
        startedAt: new Date(),
        jobsFound: 312,
      },
    };
  }

  const { db } = await import("@/db");
  const { companies, jobs, newsletterSubscribers, scrapeLogs } = await import(
    "@/db/schema"
  );
  const { eq, sql, desc, and, gte } = await import("drizzle-orm");

  const [
    [{ companyCount }],
    [{ activeJobCount }],
    [{ recentJobCount }],
    [{ subscriberCount }],
    lastScrape,
  ] = await Promise.all([
    db
      .select({ companyCount: sql<number>`count(*)::int` })
      .from(companies)
      .where(eq(companies.isActive, true)),
    db
      .select({ activeJobCount: sql<number>`count(*)::int` })
      .from(jobs)
      .where(eq(jobs.isActive, true)),
    db
      .select({ recentJobCount: sql<number>`count(*)::int` })
      .from(jobs)
      .where(
        and(
          eq(jobs.isActive, true),
          gte(jobs.createdAt, new Date(Date.now() - 24 * 60 * 60 * 1000))
        )
      ),
    db
      .select({ subscriberCount: sql<number>`count(*)::int` })
      .from(newsletterSubscribers),
    db.query.scrapeLogs.findFirst({
      orderBy: desc(scrapeLogs.startedAt),
    }),
  ]);

  return { companyCount, activeJobCount, recentJobCount, subscriberCount, lastScrape };
}

export default async function AdminDashboard() {
  const { companyCount, activeJobCount, recentJobCount, subscriberCount, lastScrape } =
    await getStats();

  const stats = [
    { title: "Active Companies", value: companyCount, icon: Building2 },
    { title: "Active Jobs", value: activeJobCount, icon: Briefcase },
    { title: "Jobs Added (24h)", value: recentJobCount, icon: Clock },
    { title: "Subscribers", value: subscriberCount, icon: Users },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {lastScrape && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Last Scrape</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Source</p>
                <p className="font-medium">{lastScrape.source}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Status</p>
                <p className="font-medium">{lastScrape.status}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Started</p>
                <p className="font-medium">
                  {lastScrape.startedAt.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">Jobs Found</p>
                <p className="font-medium">{lastScrape.jobsFound}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
