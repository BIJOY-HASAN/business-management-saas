const lowStockProducts = [
  {
    id: 1,
    name: "Wireless Mouse",
    sku: "WM-001",
    stock: 3,
    minimumStock: 10,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    sku: "MK-002",
    stock: 5,
    minimumStock: 15,
  },
  {
    id: 3,
    name: "USB Cable",
    sku: "UC-003",
    stock: 2,
    minimumStock: 20,
  },
  {
    id: 4,
    name: "Headphone",
    sku: "HP-004",
    stock: 7,
    minimumStock: 10,
  },
];

export default function LowStockProducts() {
  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Low Stock Products</h2>

        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
          {lowStockProducts.length} Products
        </span>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Available Stock</th>
              <th className="px-4 py-3">Minimum Stock</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {lowStockProducts.map((product) => (
              <tr key={product.id} className="border-b border-gray-100">
                <td className="px-4 py-4 font-medium text-gray-900">
                  {product.name}
                </td>

                <td className="px-4 py-4 text-gray-600">{product.sku}</td>

                <td className="px-4 py-4 font-semibold text-red-600">
                  {product.stock}
                </td>

                <td className="px-4 py-4 text-gray-600">
                  {product.minimumStock}
                </td>

                <td className="px-4 py-4">
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                    Low Stock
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
