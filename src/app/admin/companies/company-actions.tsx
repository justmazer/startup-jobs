"use client";

import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, EyeOff, Trash2 } from "lucide-react";

interface Company {
  id: number;
  name: string;
  slug: string;
  isActive: boolean;
}

export function CompanyActions({ company }: { company: Company }) {
  const router = useRouter();

  async function toggleActive() {
    await fetch(`/api/admin/companies/${company.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !company.isActive }),
    });
    router.refresh();
  }

  async function deleteCompany() {
    if (!confirm(`Delete ${company.name}? This will also remove all jobs.`)) {
      return;
    }
    await fetch(`/api/admin/companies/${company.id}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={toggleActive}>
          {company.isActive ? (
            <>
              <EyeOff className="h-4 w-4 mr-2" />
              Deactivate
            </>
          ) : (
            <>
              <Eye className="h-4 w-4 mr-2" />
              Activate
            </>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={deleteCompany}
          className="text-destructive"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
