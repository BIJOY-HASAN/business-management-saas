import Link from "next/link";

const menuItems = [
  { name: "Dashboard", href: "/", icon: "▦" },
  { name: "Products", href: "/products", icon: "□" },
  { name: "Categories", href: "/categories", icon: "▤" },
  { name: "Inventory", href: "/inventory", icon: "▥" },
  { name: "Customers", href: "/customers", icon: "♙" },
  { name: "Suppliers", href: "/suppliers", icon: "♧" },
  { name: "Sales", href: "/sales", icon: "↗" },
  { name: "Purchases", href: "/purchases", icon: "↙" },
  { name: "Expenses", href: "/expenses", icon: "৳" },
  { name: "Reports", href: "/reports", icon: "▥" },
  { name: "Settings", href: "/settings", icon: "⚙" },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-gray-200 bg-white p-5">
      {/* Brand */}
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-900">Business SaaS</h1>

        <p className="mt-1 text-xs text-gray-700">Management System</p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
