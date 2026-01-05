import { useState } from "react";

const emptyForm = {
  name: "",
  price: "",
  category: "",
  stock: "",
  description: "",
};

export default function ProductForm({ onSave, editingProduct }) {
  const [form, setForm] = useState(editingProduct ?? emptyForm);
  const [, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!form.name) err.name = "Name required";
    if (!form.price) err.price = "Price required";
    if (!form.category) err.category = "Category required";
    return err;
  };

  const submit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) {
      setErrors(err);
      return;
    }

    onSave(form);
    setForm(emptyForm);
  };

  const value = (key) => (editingProduct ? editingProduct[key] : form[key]);

  return (
    <form
      onSubmit={submit}
      className="grid grid-cols-2 gap-4 mb-8 p-6 rounded-xl 
              bg-linear-to-br from-sky-100 via-blue-100 to-indigo-100


               shadow-lg"
    >
      <input
        className="col-span-2 p-3 border rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-blue-500
                 transition"
        placeholder="Product Name"
        value={value("name")}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="p-3 border rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-green-500
                 transition"
        type="number"
        placeholder="Price"
        value={value("price")}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />

      <input
        className="p-3 border rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-purple-500
                 transition"
        placeholder="Category"
        value={value("category")}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <input
        className="p-3 border rounded-lg
                 focus:outline-none focus:ring-2 focus:ring-orange-500
                 transition"
        type="number"
        placeholder="Stock"
        value={value("stock")}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
      />

      <textarea
        className="col-span-2 p-3 border rounded-lg resize-none
                 focus:outline-none focus:ring-2 focus:ring-indigo-500
                 transition"
        rows={3}
        placeholder="Description"
        value={value("description")}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button
        className="col-span-2 py-3 rounded-lg font-semibold text-white
                 bg-linear-to-r from-green-500 via-emerald-500 to-teal-500
                 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600
                 active:scale-[0.98] transition-all duration-200 shadow-md"
      >
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
