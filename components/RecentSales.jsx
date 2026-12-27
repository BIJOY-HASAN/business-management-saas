const recentSales = [
  {
    invoice: "INV-1001",
    customer: "Rahim Ahmed",
    date: "24 Dec 2026",
    amount: "৳ 5,000",
    status: "Paid",
  },
  {
    invoice: "INV-1002",
    customer: "Karim Hasan",
    date: "24 Dec 2026",
    amount: "৳ 3,500",
    status: "Due",
  },
  {
    invoice: "INV-1003",
    customer: "Sakib Islam",
    date: "23 Dec 2026",
    amount: "৳ 8,000",
    status: "Paid",
  },
];

export default function RecentSales() {
  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900">Recent Sales</h2>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="px-4 py-3">Invoice</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {recentSales.map((sale) => (
              <tr key={sale.invoice} className="border-b border-gray-100">
                <td className="px-4 py-4 font-medium text-gray-900">
                  {sale.invoice}
                </td>

                <td className="px-4 py-4 text-gray-600">{sale.customer}</td>

                <td className="px-4 py-4 text-gray-600">{sale.date}</td>

                <td className="px-4 py-4 font-medium text-gray-900">
                  {sale.amount}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      sale.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {sale.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
