# Mini E-commerce Project

A full-stack mini e-commerce app with product browsing, cart, checkout, and payment.

## Stack
- **Backend**: Node.js + Express
- **Frontend**: React + Vite + Bootstrap + React-Bootstrap
- **State**: React Context (with localStorage persistence)

## Setup

### 1. Install server dependencies
```bash
cd server
npm install
npm start
```
Server runs on `http://localhost:5000`.

### 2. Install client dependencies
```bash
cd client
npm install
npm run dev
```
Client runs on `http://localhost:3000`.

## Features
- Browse 8 products with images
- Add/remove items, adjust quantity in cart
- Cart persisted in localStorage
- Checkout form with customer info & mock payment
- Order confirmation page with order details
- REST API: `GET /api/products`, `POST /api/orders`, `GET /api/orders/:id`
