import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import AdminDashboard from "./AdminDashboard";

export default async function AdminPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  try {
    const decoded = jwt.decode(token);
    if (!decoded || !decoded.id) {
      redirect("/login");
    }

    // ✅ Token valid → show dashboard
    return <AdminDashboard />;
  } catch (error) {
    redirect("/login");
  }
}
