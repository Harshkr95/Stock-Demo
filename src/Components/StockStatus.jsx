
export default function StockStatus({ quantity, threshold }) {
    const isLowStock = quantity <= threshold;
    return (
        <>
            <span className={`stock-status ${isLowStock ? "stock-status--low" : "stock-status--available"}`}>
            {isLowStock ? "Low Stock" : "In Stock"}
            </span>
        </>
    )
}
