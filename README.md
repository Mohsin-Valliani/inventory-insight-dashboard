# Inventory Insight Dashboard

A full-stack web application built to help small businesses track products, inventory levels, sales activity, and low-stock items. This project was designed as a practical business technology solution using backend APIs, database-style data handling, and a clean front-end dashboard.

## Features

- View all product records in a dashboard
- Add new products with category, price, stock, and reorder level
- Automatically identify low-stock products
- View basic inventory statistics
- Search products by name or category
- REST API endpoints for product data
- Simple front-end interface using HTML, CSS, and JavaScript

## Technologies Used

- Node.js
- Express.js
- JavaScript
- HTML
- CSS
- REST APIs
- JSON data storage

## Project Purpose

This project was created to simulate a real-world business application for inventory management. It connects software development concepts with practical business operations, including product tracking, inventory analysis, and decision support.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Returns all products |
| GET | `/api/products/low-stock` | Returns products below reorder level |
| GET | `/api/stats` | Returns inventory statistics |
| POST | `/api/products` | Adds a new product |
| DELETE | `/api/products/:id` | Deletes a product |

## How to Run

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

4. Open your browser and go to:

```bash
http://localhost:3000
```

## Screenshots

Add screenshots of the dashboard here after running the project.

## What I Learned

- How to build REST API endpoints with Express.js
- How to structure a full-stack JavaScript project
- How to connect front-end user actions to backend routes
- How to organize product and inventory data
- How software can support small business operations
