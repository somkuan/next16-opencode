import type { Metadata } from "next";
import { UsersClient } from "@/components/UsersClient";

export const metadata: Metadata = {
  title: "Users | Next.js App",
  description: "View user data from API",
};

export default function UsersPage() {
  return <UsersClient />;
}