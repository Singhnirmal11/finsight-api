# FinSight API

Finance Data Processing and Access Control Backend built for backend internship screening assessment.

## 🚀 Overview
FinSight API is a backend system designed for managing financial records, user roles, and dashboard analytics. It supports secure authentication, role-based access control, record management, filtering, and summary APIs for finance dashboards.

## 🛠 Tech Stack
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcrypt
- express-validator

## ✨ Features
- User Registration & Login
- JWT-based Authentication
- Role-Based Access Control (Admin / Analyst / Viewer)
- Financial Records CRUD
- Filtering by type, category, and date range
- Dashboard Summary APIs
- Input Validation
- Error Handling

## 👥 Roles & Permissions

### Admin
- Create, read, update, delete financial records
- Manage users
- Access dashboard insights

### Analyst
- View financial records
- Access dashboard insights

### Viewer
- View financial records
- Access dashboard insights

## 📂 Project Structure
```bash
finsight-api/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── recordController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── validateMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── recordRoutes.js
│   │   └── dashboardRoutes.js
│   ├── validators/
│   │   └── recordValidator.js
│   └── app.js
│
├── server.js
├── .env
├── package.json
└── README.md
```

## ⚙️ Environment Variables

Create a `.env` file in the root:

```env
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=finsight_db
JWT_SECRET=mySuperSecretKey123
```

## 🗄️ Database Setup

### Create Database
```sql
CREATE DATABASE finsight_db;
```

### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'analyst', 'viewer') DEFAULT 'viewer',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Financial Records Table
```sql
CREATE TABLE financial_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    amount DECIMAL(10,2) NOT NULL,
    type ENUM('income', 'expense') NOT NULL,
    category VARCHAR(100) NOT NULL,
    record_date DATE NOT NULL,
    notes TEXT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);
```

## ▶️ Run Project

### Install dependencies
```bash
npm install
```

### Start server
```bash
npm run dev
```

Server runs on:
```bash
http://localhost:8000
```

---

# 🔐 Authentication APIs

## Register
### POST `/api/auth/register`

#### Request Body
```json
{
  "name": "Nirmal Singh",
  "email": "nirmal@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

## Login
### POST `/api/auth/login`

#### Request Body
```json
{
  "email": "nirmal@gmail.com",
  "password": "123456"
}
```

---

# 💰 Financial Records APIs

## Create Record
### POST `/api/records`
**Access:** Admin only

## Get All Records
### GET `/api/records`
**Access:** Admin / Analyst / Viewer

### Optional Filters
- `?type=income`
- `?category=Salary`
- `?startDate=2026-04-01&endDate=2026-04-30`

## Get Single Record
### GET `/api/records/:id`

## Update Record
### PUT `/api/records/:id`
**Access:** Admin only

## Delete Record
### DELETE `/api/records/:id`
**Access:** Admin only

---

# 📊 Dashboard APIs

## Dashboard Summary
### GET `/api/dashboard/summary`

## Category Summary
### GET `/api/dashboard/category-summary`

## Monthly Trends
### GET `/api/dashboard/monthly-trends`

## Recent Activity
### GET `/api/dashboard/recent-activity`

---

# 🧪 Sample Test Users

You can create these users manually using the register API:

### Admin
```json
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "123456",
  "role": "admin"
}
```

### Analyst
```json
{
  "name": "Analyst User",
  "email": "analyst@test.com",
  "password": "123456",
  "role": "analyst"
}
```

### Viewer
```json
{
  "name": "Viewer User",
  "email": "viewer@test.com",
  "password": "123456",
  "role": "viewer"
}
```

---

# ⚠️ Assumptions
- Authentication is handled using JWT.
- User management is simplified for assessment purposes.
- Financial records are globally visible to all authorized roles.
- Admin is the only role allowed to modify financial data.

---

# 🔮 Future Improvements
- User management CRUD APIs
- Pagination
- Search
- Swagger API Docs
- Unit tests
- Deployment

---

# 👨‍💻 Author
Nirmal Singh