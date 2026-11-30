import { isAdmin } from "@/lib/auth";
import Admin from "./Admin";
import Login from "./Login";

export const dynamic = "force-dynamic";
export const metadata = { title: "名片後台", robots: { index: false, follow: false } };

export default async function AdminPage() {
  return (await isAdmin()) ? <Admin /> : <Login />;
}
