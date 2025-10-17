import { protectAdminRoute } from "../../../lib/auth";
import ContactSubmissions from "../../../components/admin/AdminContact";

export default async function Page() {
  protectAdminRoute();

  return (
    <div className="flex h-full mx-auto">
      <div className="flex flex-col bg-gray-50 w-96 sm:w-full">
        <main className="p-6">
          <ContactSubmissions />
        </main>
      </div>
    </div>
  );
}