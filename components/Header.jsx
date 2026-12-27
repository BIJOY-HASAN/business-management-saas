export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">My Business</h2>

        <p className="text-sm text-gray-500">Business Management Dashboard</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="rounded-lg border border-gray-200 px-4 py-2">
          <p className="text-xs text-gray-500">Current Branch</p>

          <p className="text-sm font-semibold text-gray-800">Main Branch</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-600">
            B
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">
              Business Owner
            </p>

            <p className="text-xs text-gray-500">Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}
