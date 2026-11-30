import type { Metadata } from "next";

import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata: Metadata = {
  title: "Users",
  description: "Workspace members, their roles and their access.",
};

export default function Page() {
  return <Users users={users} />;
}
