export default function ProductGrid({ products, onEdit }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      {products.map((p) => (
        <div
          key={p.id}
          className="border p-4 bg-linear-to-br from-emerald-100 via-teal-100 to-cyan-100
  rounded shadow"
        >
          <h3 className="font-bold">{p.name}</h3>
          <p>₹{p.price}</p>
          <p className="text-sm text-gray-600">{p.category}</p>
          <button className="mt-2 text-blue-600" onClick={() => onEdit(p)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}
