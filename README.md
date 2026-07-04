# NEW PARFUMS - Backend API

Premium Essential Oils & Perfume E-commerce Backend

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Start Server
```bash
npm run dev
```

## 📁 Project Structure

```
newparfums-backend/
├── config/
│   └── database.js       # MongoDB connection
├── middleware/
│   └── auth.js           # JWT authentication
├── models/
│   ├── User.js           # User model
│   ├── Product.js        # Product model
│   ├── Order.js          # Order model
│   ├── Cart.js           # Cart model
│   └── Payment.js        # Payment model
├── routes/
│   ├── auth.js           # Authentication
│   ├── users.js          # User management
│   ├── products.js       # Products
│   ├── orders.js         # Orders
│   ├── cart.js           # Shopping cart
│   ├── payment.js        # MyFatoorah payments
│   ├── admin.js          # Admin dashboard
│   └── shipping.js       # Shipping methods
├── server.js             # Main server
├── package.json
└── .env.example
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get cart
- `POST /api/cart/add` - Add item
- `PUT /api/cart/update/:id` - Update quantity
- `DELETE /api/cart/remove/:id` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/admin/all` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update status (Admin)

### Payment (MyFatoorah)
- `POST /api/payment/initiate` - Initiate payment
- `POST /api/payment/callback` - Payment callback
- `GET /api/payment/status/:id` - Check status

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - All users
- `GET /api/admin/inventory` - Inventory

### Shipping
- `GET /api/shipping/methods` - Shipping methods
- `POST /api/shipping/calculate` - Calculate cost
- `GET /api/shipping/zones` - Shipping zones

## 🔧 Environment Variables

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
MYFATOORAH_API_KEY=your_api_key
MYFATOORAH_BASE_URL=https://api.myfatoorah.com
```

## 🚀 Deployment

### Render (Recommended)
1. Create account on render.com
2. Create new Web Service
3. Connect GitHub repo
4. Set environment variables
5. Deploy

### Railway
1. Create account on railway.app
2. Deploy from GitHub
3. Add MongoDB plugin
4. Set environment variables

## 📧 Contact

For support: admin@newparfums.com
