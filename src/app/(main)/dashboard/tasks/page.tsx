import type { Metadata } from "next";

import { tasks } from "./_components/data";
import { Tasks } from "./_components/tasks";

export const metadata: Metadata = {
  title: "Tasks",
  description: "The revenue team's tasks and follow-ups.",
};

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-3xl tracking-tight">Welcome back!</h2>
        <p className="text-muted-foreground">Here's what the revenue team has on this month.</p>
      </div>
      <Tasks data={tasks} />
    </div>
  );
}
