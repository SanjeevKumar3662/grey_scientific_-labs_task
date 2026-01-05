export default function Pagination({ total, page, pageSize, onPageChange }) {
  const pages = Math.ceil(total / pageSize);

  return (
    <div className="flex gap-2 justify-center">
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          className={`px-3 py-1 border rounded ${
            page === i + 1 ? "bg-blue-600 text-white" : ""
          }`}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
