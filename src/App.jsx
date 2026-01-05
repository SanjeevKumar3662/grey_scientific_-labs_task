import { useMemo, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import ProductGrid from "./components/ProductGrid";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";

const PAGE_SIZE = 5;

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("table");
  const [editingProduct, setEditingProduct] = useState(null);
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, page]);

  const handleSave = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
    }
    setEditingProduct(null);
  };

  return (
    <div
      className="min-h-screen p-6 
                  bg-linear-to-br 
                  from-indigo-100 via-purple-100 to-pink-100
                  relative overflow-hidden"
    >
      {/* Decorative blurred blobs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-300 rounded-full blur-3xl opacity-30" />
      <div className="absolute top-1/2 -right-24 w-96 h-96 bg-pink-300 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-300 rounded-full blur-3xl opacity-30" />

      {/* Main Card */}
      <div
        className="relative max-w-6xl mx-auto 
                    bg-white/80 backdrop-blur-xl 
                    p-8 rounded-2xl shadow-2xl"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1
            className="text-4xl font-extrabold 
                       bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600
                       bg-clip-text text-transparent"
          >
            Product Manager
          </h1>

          <button
            onClick={() => setView((v) => (v === "table" ? "grid" : "table"))}
            className="mt-4 md:mt-0 px-6 py-2 rounded-xl font-semibold text-white
                     bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500
                     hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600
                     shadow-lg active:scale-95 transition-all duration-200"
          >
            Switch to {view === "table" ? "Grid" : "Table"} View
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <SearchBar onSearch={setSearch} />
        </div>

        {/* Form */}
        <ProductForm onSave={handleSave} editingProduct={editingProduct} />

        {/* Products */}
        <div className="mt-6">
          {view === "table" ? (
            <ProductTable
              products={paginatedProducts}
              onEdit={setEditingProduct}
            />
          ) : (
            <ProductGrid
              products={paginatedProducts}
              onEdit={setEditingProduct}
            />
          )}
        </div>

        {/* Pagination */}
        <div className="mt-10">
          <Pagination
            total={filteredProducts.length}
            page={page}
            pageSize={PAGE_SIZE}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
