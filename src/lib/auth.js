import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";

export function protectAdminRoute() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET);
    if (decoded.role !== "admin") {
      redirect(decoded.role === "user" ? "/shop" : "/login");
    }
    return decoded.role;
  } catch (error) {
    redirect("/login");
  }
}