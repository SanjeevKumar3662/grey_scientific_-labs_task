export default function ProductTable({ products, onEdit }) {
  return (
    <table className="w-full border mb-4">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Name</th>
          <th className="p-2">Price</th>
          <th className="p-2">Category</th>
          <th className="p-2">Stock</th>
          <th className="p-2"></th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id} className="border-t">
            <td className="p-2">{p.name}</td>
            <td className="p-2">₹{p.price}</td>
            <td className="p-2">{p.category}</td>
            <td className="p-2">{p.stock}</td>
            <td className="p-2">
              <button className="text-blue-600" onClick={() => onEdit(p)}>
                Edit
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
