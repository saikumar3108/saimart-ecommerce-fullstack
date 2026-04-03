# SaiMart E-commerce Project

SaiMart is a full-stack e-commerce web application built with React and Spring Boot. It includes separate customer and admin flows, live stock updates, checkout validation, and order tracking.

## Features

- Customer registration and login with JWT authentication
- Product browsing, product details, cart, and checkout
- Server-side order pricing and stock reduction
- Admin-only product management
- Admin order status updates: `Placed`, `Packed`, `Shipped`, `Delivered`
- Customer order tracking in `My Orders`

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Axios, React Router
- Backend: Spring Boot, Spring Security, JWT, Spring Data JPA
- Database: MySQL

## Project Structure

- `ecom_frontend/` - React frontend
- `backend/` - Spring Boot backend

## How To Run

### 1. Backend

Set environment variables before starting the backend:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/ecommerce"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Then run:

```powershell
cd backend
./mvnw spring-boot:run
```

### 2. Frontend

```powershell
cd ecom_frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and backend runs on `http://localhost:8080`.

## Admin Access

The configured admin email is:

```text
admin@saimart.com
```

Register or log in with that email to access the admin panel.

## Demo Flow

1. Log in as customer and place an order.
2. Open `My Orders` and confirm status is `Placed`.
3. Log in as admin and open `/admin/products`.
4. Update the order status.
5. Return to customer `My Orders` and confirm the updated status is visible.

## Notes

- Do not commit real database credentials.
- Backend tests and frontend build were verified successfully.
