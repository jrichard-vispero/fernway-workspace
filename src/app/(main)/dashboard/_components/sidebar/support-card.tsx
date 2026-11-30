import Link from "next/link";

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SupportCard() {
  return (
    <Card size="sm" className="overflow-hidden shadow-none group-data-[collapsible=icon]:hidden">
      <CardHeader className="min-w-0 px-4">
        <CardTitle className="truncate text-sm">Q4 forecast lock: Dec 12</CardTitle>
        <CardDescription className="line-clamp-3">
          Commit your open deals before finance closes the quarter. Review them in{" "}
          <Link prefetch={false} href="/dashboard/crm" className="text-foreground hover:underline">
            CRM
          </Link>
          .
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
