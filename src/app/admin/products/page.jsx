import { protectAdminRoute } from "../../../lib/auth";
import ProductTable from "../../../components/admin/AdminProductTable";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex h-full container mx-auto bg-white dark:bg-white">
      <div className="flex flex-col w-96 sm:w-full">
        <main className="p-6">
          <ProductTable />
        </main>
      </div>
    </div>
  );
}