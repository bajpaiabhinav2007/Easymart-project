# Easymart-project

# 🛒 EasyMart

EasyMart is a modern e-commerce platform designed to provide a seamless online shopping experience. It allows customers to browse products, manage their carts, place orders, and track purchases, while administrators can efficiently manage inventory, products, and customer orders.

---

## 🚀 Features

### Customer Features
- User Registration & Authentication
- Browse Products by Categories
- Search and Filter Products
- Shopping Cart Management
- Secure Checkout Process
- Order Tracking
- User Profile Management
- Wishlist Support

### Admin Features
- Admin Dashboard
- Product Management (Add, Edit, Delete)
- Category Management
- Order Management
- Customer Management
- Inventory Tracking
- Sales Analytics

---

## 🛠️ Tech Stack

### Frontend
- React.js / HTML / CSS / JavaScript
- Bootstrap / Tailwind CSS

### Backend
- Node.js & Express.js
- REST API

### Database
- MySQL / MongoDB / PostgreSQL

### Authentication
- JWT Authentication
- Role-Based Access Control

---

## 📂 Project Structure

```bash
EasyMart/
│
├── client/                 # Frontend Application
│   ├── src/
│   ├── public/
│   └── assets/
│
├── server/                 # Backend Application
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── services/
│
├── database/
├── docs/
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/easymart.git
cd easymart
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=easymart
JWT_SECRET=your_secret_key
```

### 4. Start the Application

```bash
npm start
```

For development mode:

```bash
npm run dev
```

---

## 🗄️ Database Setup

Create the database:

```sql
CREATE DATABASE easymart;
```

Run migrations:

```bash
npm run migrate
```

---

## 🔒 Security Features

- Secure Password Hashing
- JWT-Based Authentication
- Role-Based Authorization
- Protected API Routes
- Input Validation & Sanitization

---

## 📸 Screenshots

Add screenshots of your application here.

### Home Page
![Home Page](screenshots/home.png)

### Product Listing
![Products](screenshots/products.png)

### Admin Dashboard
![Dashboard](screenshots/dashboard.png)

---

## 🧪 Testing

Run tests using:

```bash
npm test
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (`feature/new-feature`)
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name *Abhinav Bajpai*

- Email: your-bajpaiabhinav64@gmail.com
- GitHub: bajpaiabhinav2007

---

## ⭐ Support

If you like this project, please give it a star on GitHub and share it with others.
