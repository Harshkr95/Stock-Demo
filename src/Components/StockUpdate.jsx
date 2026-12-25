import { useState } from "react";

export default function StockUpdate({ products, onUpdate, isSaving }) {
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (productId === "" || quantity === "") {
      alert("Please select a product and enter a quantity");
      return;
    }

    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 0) {
      alert("Enter a valid non-negative number");
      return;
    }

    const saved = await onUpdate(Number(productId), newQuantity);

    if (saved) setQuantity("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-md space-y-5 rounded-2xl border border-gray-700 bg-gray-800 p-6 shadow-lg"
    >
      <h2 className="text-xl font-semibold text-gray-100">Update Inventory</h2>

      <div>
        <label
          htmlFor="product"
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          Select Product
        </label>
        <select
          id="product"
          required
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="w-full rounded-lg border border-gray-600 bg-gray-700 p-3 text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">Choose Product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="quantity"
          className="mb-2 block text-sm font-medium text-gray-300"
        >
          New Quantity
        </label>
        <input
          id="quantity"
          type="number"
          min="0"
          step="1"
          required
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Enter new quantity"
          className="w-full rounded-lg border border-gray-600 bg-gray-700 p-3 text-gray-100 placeholder-gray-400 outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        disabled={isSaving}
        className="w-full cursor-pointer rounded-lg bg-indigo-600 py-3 font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Update Stock"}
      </button>
    </form>
  );
}
