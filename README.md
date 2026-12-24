# Inventory Dashboard: Low-Stock Alert Mini Demo

A small React app for monitoring product stock, updating quantities and spotting items that are running low.

## Features

- Product list with quantity and low-stock threshold
- Summary cards for total products and low-stock items
- Stock update form with validation (whole numbers, 0 or more)
- Saving state that disables the button to prevent double submits
- Success and error messages
- "Simulate save failure" toggle to test error handling
- Changes persist across reloads using `localStorage`
- Dark theme with a responsive layout

## Tech Stack

- React (with Hooks)
- Vite
- Tailwind CSS v4

## Getting Started

You need Node.js (a current LTS version) and npm.

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
├── Components/
│   ├── InventoryTable.jsx   # Displays the products
│   └── StockUpdate.jsx      # Form to update a quantity
├── Pages/
│   └── Dashboard.jsx        # State, summary and save logic
├── data.js                  # Starting product data
├── App.jsx
├── main.jsx
└── index.css                # Tailwind import
```

## How It Works

A product is **low stock** when:

```
quantity <= threshold
```

Starting data:

| Product    | Quantity | Threshold | Status    |
|------------|----------|-----------|-----------|
| Rice Bags  | 8        | 5         | In stock  |
| Tea Packs  | 2        | 3         | Low stock |
| Soap       | 5        | 5         | Low stock |

Saving is simulated with a 500 ms delay. If it fails, the stock stays unchanged and the entered quantity remains in the form so you can retry.

## Testing Manually

1. Set Rice Bags to `4`. The low-stock count should go from 2 to 3.
2. Reload the page. The new quantity should remain.
3. Tick **Simulate save failure** and update any product. An error should appear and the stock should not change.
4. Untick it and submit again. The update should succeed.

## Resetting the Data

Run this in the browser console, then reload:

```js
localStorage.removeItem("products");
```

## Limitations

- No backend or database; data is stored only in the current browser.
- Products cannot be added or deleted.

## Possible Improvements

- REST API with a database (for example, Express and MongoDB)
- Add, edit and delete products
- Search and low-stock filter
- Automated tests

## Author

**Harsh Kumar** ([GitHub](https://github.com/Harshkr95))
