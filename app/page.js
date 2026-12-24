import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-200">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <p className="mt-2 text-gray-600">
          Welcome to your Business Management System.
        </p>

        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Total Sales", value: "৳ 50,000" },
            { title: "Total Orders", value: "120" },
            { title: "Total Products", value: "275" },
            { title: "Low Stock", value: "12" },
          ].map((item) => (
            <div key={item.title} className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-sm text-gray-500">{item.title}</h2>

              <p className="mt-3 text-2xl font-bold text-gray-800">
                {item.value}
              </p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
