import { protectAdminRoute } from "../../../../lib/auth";
import AddProductForm from "../../../../components/admin/AdminAddProductForm";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex min-h-screen container mx-auto">
      <div className="flex-1 flex flex-col bg-gray-50">
        <main className="container p-6">
          <AddProductForm />
        </main>
      </div>
    </div>
  );
}