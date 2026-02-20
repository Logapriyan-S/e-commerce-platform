E-Comerce-Platform/
│
├── backend/                 # Django REST API
│
├── frontend-client/         # Buyer / Customer UI (Vite + React)
│
├── frontend-admin/          # Seller / Admin Panel (React)
│
└── README.md
🚀 Features
🔐 Authentication

User Registration

Login with JWT

Access & Refresh Tokens

Protected Routes

Admin-only product management

🛍 Buyer (Client Panel)

View products by category

Search & filter products

Price range filter

Add to cart

Order confirmation

Order history

Responsive UI

Toast notifications

Image sliders & banners

🛠 Seller/Admin Panel

Admin Login

Add product

Edit product

Delete product

View product list

Protected admin routes

⚙ Backend Features

Custom User model

Product model with multiple images

Category model

Cart system

Order system

JWT authentication

Serializer validation

File upload handling

Full image URL return in API

🧰 Tech Stack
Backend

Django

Django REST Framework

Simple JWT

PostgreSQL

Python Decouple

Frontend Client

React

TypeScript

Vite

Tailwind CSS

Axios

Context API

Frontend Admin

React

TypeScript

Redux Toolkit

Axios

🔧 Installation Guide
1️⃣ Clone Repository
git clone https://github.com/Logapriyan-S/E-Commerce-Platform.git
cd E-Commerce-Platform
2️⃣ Backend Setup
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
pip install -r requirements.txt

Create .env file:

SECRET_KEY=your_secret_key
DEBUG=True
DATABASE_NAME=your_db
DATABASE_USER=your_user
DATABASE_PASSWORD=your_password
DATABASE_HOST=localhost
DATABASE_PORT=5432

Run:

python manage.py migrate
python manage.py runserver

Backend runs on:

http://127.0.0.1:8000/
3️⃣ Frontend Client Setup (Buyer)
cd frontend-client
npm install
npm run dev

Runs on:

http://localhost:5173
4️⃣ Frontend Admin Setup (Seller)
cd frontend-admin
npm install
npm start

Runs on:

http://localhost:3000
🔐 API Authentication Flow

User logs in

Receives:

Access Token

Refresh Token

Access token used for protected API calls

Refresh token generates new access token

🗂 Important Notes

node_modules is ignored

.env files are not committed

db.sqlite3 is ignored

media/ is ignored

Production uses PostgreSQL

📌 Future Improvements

Payment Gateway Integration

Order Status Tracking

Admin Analytics Dashboard

Wishlist Feature

Email Notifications

Deployment with Docker

CI/CD Pipeline
