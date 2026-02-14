import { redirect } from "next/navigation";
import Link from "next/link";
import { auth, signOut } from "@/lib/auth";
import { isMockMode } from "@/db/mock-data";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Building2,
  ScrollText,
  Users,
  LogOut,
  ArrowLeft,
} from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let userEmail = "admin@demo.local";

  if (!isMockMode()) {
    const session = await auth();
    if (!session?.user) {
      redirect("/admin/login");
    }
    userEmail = session.user.email || userEmail;
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-60 border-r bg-muted/30 p-4 flex flex-col">
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to site
          </Link>
          <h2 className="font-bold text-lg mt-2">Admin</h2>
          <p className="text-xs text-muted-foreground">{userEmail}</p>
        </div>

        <nav className="flex-1 space-y-1">
          <Link
            href="/admin"
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
          <Link
            href="/admin/companies"
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
          >
            <Building2 className="h-4 w-4" />
            Companies
          </Link>
          <Link
            href="/admin/scrape-logs"
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
          >
            <ScrollText className="h-4 w-4" />
            Scrape Logs
          </Link>
          <Link
            href="/admin/subscribers"
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover:bg-muted transition-colors"
          >
            <Users className="h-4 w-4" />
            Subscribers
          </Link>
        </nav>

        {!isMockMode() && (
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/admin/login" });
            }}
          >
            <Button variant="ghost" size="sm" className="w-full justify-start">
              <LogOut className="h-4 w-4 mr-2" />
              Sign out
            </Button>
          </form>
        )}
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
