import { protectAdminRoute } from "../../../lib/auth";
import CouponGenerator from "../../../components/admin/AdminCouponGenerator";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex h-full container mx-auto">
      <div className="flex-1 flex flex-col bg-gray-50">
        <main className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Coupon Management</h1>
          <CouponGenerator />
        </main>
      </div>
    </div>
  );
}