import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminDashboard from "../admin/AdminDashboard";
import jwt from "jsonwebtoken";

export default async function AdminPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;


  if (!token) {
    redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET, { ignoreExpiration: true }); // Temporary ignore expiry

    if (decoded.role !== "admin") {
      redirect(decoded.role === "user" ? "/shop" : "/login");
    }
    return <AdminDashboard initialRole={decoded.role} />;
  } catch (error) {
    redirect("/login");
  }
}