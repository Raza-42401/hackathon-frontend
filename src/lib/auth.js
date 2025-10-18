import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";

export function protectAdminRoute() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  // Agar token nahi hai → login page bhej do
  if (!token) {
    redirect("/login");
  }

  try {
    // Sirf decode kar rahe hain (verify nahi kar rahe, role check nahi)
    const decoded = jwt.decode(token);

    // Agar decode fail ho gaya → login bhej do
    if (!decoded) {
      redirect("/login");
    }

    // ✅ Login user allowed
    return decoded;
  } catch (error) {
    // Token invalid ya expire → redirect to login
    redirect("/login");
  }
}
