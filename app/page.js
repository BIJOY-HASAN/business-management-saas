import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

const dashboardStats = [
  { title: "Total Sales", value: "৳ 50,000" },
  { title: "Total Orders", value: "120" },
  { title: "Total Products", value: "250" },
  { title: "Low Stock", value: "12" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <p className="mt-2 text-gray-600">
          Welcome to your Business Management System.
        </p>

        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((item) => (
            <StatCard key={item.title} title={item.title} value={item.value} />
          ))}
        </section>
      </main>
    </div>
  );
}
