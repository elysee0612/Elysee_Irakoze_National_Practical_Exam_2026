# Stock Management System (SMS)

Project Owner: Elysee Irakoze

## Project Overview
This repository contains a complete Stock Management System for the Rwanda National Practical Exam 2025–2026. The application uses a React.js frontend with Tailwind CSS and an Express.js backend connected to a MySQL database managed through XAMPP.

## Folder Structure

Elysee_Irakoze_National_Practical_Exam_2026/
├── backend-project/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend-project/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
├── create_sms.sql
└── README.md

## Database Setup
1. Start XAMPP and enable MySQL.
2. Open phpMyAdmin or use the MySQL console.
3. Run the SQL script in `create_sms.sql`.
4. Update `backend-project/.env` if your MySQL credentials are different.

MySQL database details:
- Database name: `SMS`
- Default host: `127.0.0.1`
- Default user: `root`
- Default password: blank

## Running Backend
1. Open a terminal in `backend-project`.
2. Run `npm install`.
3. Run `npm run dev` to start the backend with nodemon, or `npm start`.
4. Backend API will be available at `http://localhost:5000`.

## Running Frontend
1. Open a terminal in `frontend-project`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Frontend will open at `http://localhost:5173` by default.

## API Documentation

### Authentication
- `POST /api/login`
  - Body: `{ username, password }`
  - Default credentials: `admin` / `admin123`

### Products
- `GET /api/products`
- `POST /api/products`
  - Body: `{ productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived }`

### Warehouses
- `GET /api/warehouses`
- `POST /api/warehouses`
  - Body: `{ warehouseCode, warehouseName, warehouseLocation }`

### Transactions
- `GET /api/transactions`
- `POST /api/transactions`
  - Body: `{ transactionDate, quantityMoved, transactionType, productCode, warehouseCode }`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`

### Reports
- `GET /api/dashboard`
- `GET /api/reports?period=daily|weekly|monthly`

## Frontend Pages
- Login
- Dashboard
- Product
- Warehouse
- Transactions
- Reports
- Logout

## Notes
- The backend uses JWT-based protected routes.
- The frontend uses Axios to integrate with the backend.
- Tailwind CSS builds the responsive design, cards, forms, nav, and tables.
