import { protectAdminRoute } from "../../../lib/auth";
import UsersTable from "../../../components/admin/AdminUsersTable";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex h-full mx-auto">
      <div className="flex flex-col bg-gray-50 w-96 sm:w-full">
        <main className="p-6">
          <UsersTable />
        </main>
      </div>
    </div>
  );
}