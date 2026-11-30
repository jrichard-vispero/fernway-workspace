import { siChase, siShopify, siStripe, siWellsfargo } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const bankAccounts = [
  {
    id: 1,
    bank: "Chase Operating",
    last4: "4182",
    balance: "$2,184,306.60",
    icon: siChase,
    iconColor: "fill-foreground",
  },
  {
    id: 2,
    bank: "Chase Payroll",
    last4: "1004",
    balance: "$612,400.11",
    icon: siChase,
    iconColor: "fill-foreground",
  },

  {
    id: 4,
    bank: "Wells Fargo Reserve",
    last4: "9912",
    balance: "$1,450,000.00",
    icon: siWellsfargo,
    iconColor: "fill-foreground",
  },
];

const payoutAccounts = [
  {
    id: 1,
    name: "Shopify Payments",
    source: "Fernway Store",
    balance: "Pending payout",
    usdValue: "$48,320.15",
    icon: siShopify,
  },
  {
    id: 2,
    name: "Stripe",
    source: "Wholesale invoices",
    balance: "In transit",
    usdValue: "$41,060.40",
    icon: siStripe,
  },
];

export function CashAccounts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal">Cash Accounts</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-4">
          {bankAccounts.map((account) => (
            <div key={account.id} className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-foreground text-sm leading-none font-medium">
                    {account.bank} • **** {account.last4}
                  </span>
                </div>
                <span className="text-muted-foreground text-xs font-normal">{account.balance}</span>
              </div>
              <div className="bg-background flex size-9 shrink-0 items-center justify-center rounded-md border">
                <SimpleIcon icon={account.icon} />
              </div>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex flex-col gap-4">
          {payoutAccounts.map((payout) => (
            <div key={payout.id} className="flex items-center justify-between">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-foreground text-sm leading-none font-medium">
                    {payout.name} • {payout.source}
                  </span>
                </div>
                <span className="text-muted-foreground text-xs font-normal">
                  {payout.balance} • {payout.usdValue}
                </span>
              </div>
              <div className="bg-background flex size-9 shrink-0 items-center justify-center rounded-md border">
                <SimpleIcon icon={payout.icon} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground text-[10px] font-medium">
              Treasury policy: <span className="text-foreground">90 days of runway</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-1 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
            <span className="text-[9px] font-bold tracking-widest text-green-500 uppercase">Within policy</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
