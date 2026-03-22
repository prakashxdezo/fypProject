# ToyVerse — Full Stack E-Commerce Platform

A full-featured toy marketplace with customer, seller, and admin panels.

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS + MUI + Redux Toolkit
- **Backend**: Node.js + Express + MongoDB Atlas
- **Payments**: Khalti, eSewa, Cash on Delivery
- **Email**: Gmail SMTP (Nodemailer)
- **Storage**: Cloudinary (product images)

---

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder:

```env
PORT=8081
DB_URI=mongodb+srv://prakashxdezo_db_user:TXhXPklPLe4HHHaA@cluster0.9wjp4s9.mongodb.net/?appName=Cluster0
JWT_SECRET=toyverse_jwt_secret_2024
EMAIL_USER=prakash.xdezo@gmail.com
EMAIL_PASS=buvorjsglceuvtpl
KHALTI_PUBLIC_KEY=dbeb0053b71c464899cd2103f2edf737
KHALTI_SECRET_KEY=c572895550f34563b9ff627654a934a6
ESEWA_PRODUCT_CODE=EPAYTEST
ESEWA_SECRET_KEY=8gBm/:&EnhH.1/q
ESEWA_GATEWAY_URL=https://rc-epay.esewa.com.np/api/epay/main/v2/form
FRONTEND_URL=http://localhost:5173
ADMIN_EMAIL=prakash.xdezo@gmail.com
```

Then run:

```bash
npm start
# or: node src/index.js
```

Backend runs at: `http://localhost:8081`

---

### 2. Frontend Setup

```bash
cd frontend
npm install
```

The `.env` file in `frontend/` is already configured:

```env
VITE_API_URL=http://localhost:8081
```

Then run:

```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Features

### Customer
- Browse toys by category (Action Figures, Educational, Board Games, Outdoor)
- Product detail pages with image gallery
- ❤️ **Wishlist** — save favourite products, add to cart from wishlist
- Shopping cart with quantity management
- Checkout with 3 payment methods:
  - 💜 **Khalti** digital wallet
  - 💚 **eSewa** digital wallet
  - 💵 **Cash on Delivery**
- Order history and tracking
- OTP-based login (email OTP from ToyVerse)

### Seller
- Seller registration and profile
- Product management (add, list)
- Order management with status updates
- Transaction history
- Revenue dashboard

### Admin
- Seller account management (approve/suspend/ban)
- Coupon creation and management
- Home page category management
- Deal/offer management

---

## Payment Integration Notes

### Khalti (Test Mode)
- Uses test keys — payments go through Khalti sandbox
- Test with Khalti test account credentials

### eSewa (Test/Sandbox Mode)
- Uses `EPAYTEST` product code
- Test eSewa URL: `https://rc-epay.esewa.com.np`
- Test credentials: eSewa ID `9806800001`, Password `Nepal@123`, MPIN `1122`

### For Production
- Replace `ESEWA_GATEWAY_URL` with `https://epay.esewa.com.np/api/epay/main/v2/form`
- Replace `ESEWA_PRODUCT_CODE` with your live merchant code
- Replace `ESEWA_SECRET_KEY` with your live secret key
- Replace Khalti test keys with live keys from khalti.com
- Update `FRONTEND_URL` to your deployed frontend domain
