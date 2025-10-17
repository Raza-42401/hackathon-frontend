import UserLogout from "../user/UserLogout";

export default function Settings() {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
      <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      <div>
      <UserLogout />
      </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Store Name</label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              placeholder="e.g., Spread Fit"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Currency</label>
            <select
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>PKR</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Store Description</label>
            <textarea
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500"
              rows={4}
              placeholder="Enter store description"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}