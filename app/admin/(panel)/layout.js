import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import Shell from "../../../components/admin/Shell";
import "../admin.css";

export const metadata = { title: "Admin | Future Farms", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return <Shell>{children}</Shell>;
}
