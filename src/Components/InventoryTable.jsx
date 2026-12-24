import StockStatus from "./StockStatus";


export default function InventoryTable({products}) {
    
    return (
        <table>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Available Units</th>
                    <th>Threshold</th>
                    <th>Status</th>
                </tr>
            </thead>

            <tbody>
                {products.map((product)=>(
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.quantity}</td>
                        <td>{product.threshold}</td>
                        <td><StockStatus quantity={product.quantity} threshold={product.threshold}/></td>
                    </tr>
                ))}
            </tbody>

        </table>
    )
}