# ⭐ Store Rating Platform – FullStack Project

A complete FullStack project where users can rate stores, store owners can manage products, and the admin can manage users & stores. Built using **React**, **ExpressJS**, **Sequelize**, **MySQL/PostgreSQL**, **JWT Auth**, and **Axios**.

---

## 🚀 Features

### 👤 **Authentication**

* User login & register
* JWT-based authentication
* Protected routes (Owner Dashboard, Admin Dashboard)

### 🏪 **Store Management** (Admin)

* Create store
* Assign store to owner
* Update or delete store
* View assigned owners & store list

### 🧑‍💼 **Owner Dashboard**

* View their store
* Add product
* Edit product
* Delete product
* See store ratings (average)

### ⭐ **Rating System** (Users)

* Rate a store (1–5 stars)
* Prevent duplicate rating per user
* Auto-update store average rating

### 🛒 **Product System**

* Add product name & price
* Edit and update values
* Delete product

---

## 🛠️ Tech Stack

### **Frontend**

* React (Vite)
* Axios
* React Router
* CSS Modules

### **Backend**

* Node.js / Express.js
* Sequelize ORM
* JWT Authentication
* bcrypt.js

### **Database**

* MySQL / PostgreSQL (any works)

---

## 📂 Folder Structure

```
project/
├── backend/
│   ├── controller/
│   ├── route/
│   ├── models/
│   ├── config/db.js
│   ├── server.js
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── App.jsx
    │   └── main.jsx
```

---

## ⚙️ Backend Setup

### 1️⃣ Install dependencies

```bash
cd backend
npm install
```

### 2️⃣ Configure database

Edit `config/db.js`:

```js
const sequelize = new Sequelize('database', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql',
});
```

### 3️⃣ Start server

```bash
node server.js
```

Server runs on:

```
http://localhost:5000
```

---

## 🖥️ Frontend Setup

### 1️⃣ Install dependencies

```bash
cd frontend
npm install
```

### 2️⃣ Run frontend

```bash
npm run dev
```

App starts on:

```
http://localhost:5173
```

---

## 🔐 API Routes

### **Auth**

* POST `/api/auth/register`
* POST `/api/auth/login`

### **Store**

* GET `/api/stores/my-store` (Owner)
* POST `/api/stores/create` (Admin)
* PUT `/api/stores/update/:id`
* DELETE `/api/stores/delete/:id`

### **Product**

* POST `/api/products/add`
* PUT `/api/products/update/:id`
* DELETE `/api/products/delete/:id`

### **Rating**

* POST `/api/ratings/add`
* GET `/api/ratings/store/:storeId`

---

## ⭐ Rating Calculation

Frontend:

```js
const averageRating = store?.Ratings?.length
  ? (
      store.Ratings.reduce((sum, r) => sum + Number(r.value), 0) /
      store.Ratings.length
    ).toFixed(1)
  : "No Ratings Yet";
```

Backend association:

```js
Store.hasMany(Rating, { foreignKey: "storeId", as: "Ratings" });
Rating.belongsTo(Store, { foreignKey: "storeId" });
```

---

## 🧪 Tests (Manual)

* Login as User → Rate Store → Check Dashboard
* Login as Owner → Add/Edit/Delete Product
* Login as Admin → Assign Store → Re-check Owner Dashboard

---


## 📸 Screenshots

---

### 🔐 Login Page  
![Login Page](./src/assets/login.png)

---

### 📝 Signup Page  
![Signup Page](./src/assets/signup.png)

---

### 👤 User Dashboard  
![User Dashboard](./src/assets/userdashboard.png)

---

### 🛠️ Admin Dashboard  
![Admin Dashboard](./src/assets/admindashboard.png)

---

### 🏪 Owner Dashboard  
![Owner Dashboard](./src/assets/ownerdashboard.png)

---



## 🏁 Conclusion

Your fullstack rating platform is fully functional with authentication, product management, store rating, and owner/admin dashboards. 🚀

