import { useState } from "react";

import InventoryTable from "../Components/InventoryTable";
import StockUpdate from "../Components/StockUpdate";
import { Products } from "../Mockdata";

export default function Dashboard() {
  const [products, setProducts] = useState(Products);
  const [status, setStatus] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  const lowStockCount = products.filter(
    (p) => p.quantity <= p.threshold,
  ).length;

  async function updateStock(id, newQuantity) {
    setIsSaving(true);
    setStatus(null);

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      if (simulateFailure) {
        throw new Error("Failed to save inventory");
      }

      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, quantity: newQuantity } : p)),
      );
      setStatus({ type: "success", text: "Stock updated successfully!" });
      return true;
    } catch (error) {
      setStatus({ type: "error", text: `${error.message}. Please try again.` });
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-900 p-4 text-gray-100 sm:p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold">Inventory Dashboard</h1>
        <p className="mb-6 text-gray-400">
          Monitor and manage your product stock.
        </p>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-gray-800 p-5 shadow">
            <h2 className="text-lg font-semibold">Total Products</h2>
            <p className="text-3xl font-bold">{products.length}</p>
          </div>
          <div className="rounded-xl bg-gray-800 p-5 shadow">
            <h2 className="text-lg font-semibold">Low Stock Items</h2>
            <p className="text-3xl font-bold text-red-400">{lowStockCount}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <InventoryTable products={products} />
        </div>

        <div className="mt-6">
          <StockUpdate
            products={products}
            onUpdate={updateStock}
            isSaving={isSaving}
          />
        </div>

        <label className="mt-5 flex items-center gap-2">
          <input
            type="checkbox"
            checked={simulateFailure}
            onChange={(e) => setSimulateFailure(e.target.checked)}
          />
          Simulate save failure
        </label>

        {status && (
          <p
            role={status.type === "error" ? "alert" : "status"}
            className={`mt-4 rounded-lg p-3 font-medium ${
              status.type === "error"
                ? "bg-red-950 text-red-300"
                : "bg-green-950 text-green-300"
            }`}
          >
            {status.text}
          </p>
        )}
      </div>
    </main>
  );
}
