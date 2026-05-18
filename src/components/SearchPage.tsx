export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex w-full">

      {/* LEFT FILTER PANEL */}
      <aside className="w-1/4 bg-white border-r border-gray-200 p-4">
        <h2 className="text-lg font-semibold mb-4">Filters</h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Position</label>
            <input
              className="w-full border rounded-md p-2 mt-1"
              placeholder="e.g. Forward"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Team</label>
            <input
              className="w-full border rounded-md p-2 mt-1"
              placeholder="e.g. Lakers"
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
            Apply Filters
          </button>
        </div>
      </aside>

      {/* RIGHT RESULTS AREA */}
      <main className="w-3/4 p-6">
        {/* GRID */}
        <div className="grid grid-cols-4 gap-4">

          {/* PLACEHOLDER CARDS */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <div className="h-24 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}

        </div>
      </main>

    </div>
  );
}