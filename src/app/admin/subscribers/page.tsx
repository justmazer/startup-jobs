export const dynamic = "force-dynamic";

import { isMockMode } from "@/db/mock-data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExportButton } from "./export-button";

const MOCK_SUBSCRIBERS = [
  { id: 1, email: "alice@example.com", isConfirmed: true, subscribedAt: new Date(Date.now() - 86400000 * 5) },
  { id: 2, email: "bob@startup.io", isConfirmed: true, subscribedAt: new Date(Date.now() - 86400000 * 3) },
  { id: 3, email: "carol@devtools.co", isConfirmed: true, subscribedAt: new Date(Date.now() - 86400000 * 2) },
  { id: 4, email: "dave@techfirm.com", isConfirmed: false, subscribedAt: new Date(Date.now() - 86400000) },
  { id: 5, email: "eve@example.org", isConfirmed: true, subscribedAt: new Date() },
];

async function getSubscribers() {
  if (isMockMode()) return MOCK_SUBSCRIBERS;

  const { db } = await import("@/db");
  const { newsletterSubscribers } = await import("@/db/schema");
  const { desc } = await import("drizzle-orm");

  return db
    .select()
    .from(newsletterSubscribers)
    .orderBy(desc(newsletterSubscribers.subscribedAt));
}

export default async function AdminSubscribersPage() {
  const subscribers = await getSubscribers();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Subscribers ({subscribers.length})
        </h1>
        <ExportButton subscribers={subscribers.map((s) => s.email)} />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Subscribed</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscribers.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell className="font-medium">{sub.email}</TableCell>
                <TableCell>
                  <Badge
                    variant={sub.isConfirmed ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {sub.isConfirmed ? "Confirmed" : "Pending"}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {sub.subscribedAt.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
            {subscribers.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground py-8"
                >
                  No subscribers yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
