import { protectAdminRoute } from "../../../lib/auth";
import UploadReport from "../../../components/admin/AdminUploadReport";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex h-full container mx-auto">
      <div className="flex-1 flex flex-col bg-gray-50">
        <main className="p-6">
          <UploadReport />
        </main>
      </div>
    </div>
  );
}