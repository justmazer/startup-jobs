import Link from "next/link";
import { Briefcase } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Briefcase className="h-5 w-5" />
            Startup Jobs
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Browse
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="text-center">
              <h3 className="font-semibold mb-1">Stay updated</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Get weekly updates on new jobs at top startups.
              </p>
            </div>
            <NewsletterForm />
            <p className="text-xs text-muted-foreground mt-4">
              Startup Jobs &mdash; A curated directory of jobs at VC-backed
              startups. Updated every 4 hours.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
