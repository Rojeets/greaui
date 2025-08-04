# Grea

Full-stack application with a Laravel backend and React frontend.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Rojeets/Grea.git
cd Grea
```

---

### 2. Backend Setup (Laravel)

```bash
cd backend
```

#### ➤ Install PHP dependencies:

```bash
composer install
```

#### ➤ Copy and configure your `.env` file:

```bash
cp .env.example .env
```

> ⚠️ Update your `.env` file with your database credentials.

#### ➤ Generate application key:

```bash
php artisan key:generate
```

#### ➤ Run migrations and seed the database:

```bash
php artisan migrate --seed
```

#### ➤ Serve the Laravel backend:

```bash
php artisan serve
```

> The backend will usually be available at `http://127.0.0.1:8000`

---

### 3. Frontend Setup (React)

Open a **new terminal window** and return to the main project directory:

```bash
cd ..
```

#### ➤ Install Node modules:

```bash
npm install
```

#### ➤ Start the React development server:

```bash
npm start
```

> The frontend will usually be available at `http://localhost:3000`

---

## 🧪 Notes

- Make sure your PHP, Composer, Node.js, and npm are properly installed.
- Ensure your database is running and accessible as configured in `.env`.
- Laravel and React servers must be running concurrently for the app to work fully.

---

## 📂 Project Structure

```
Grea/
├── backend/        # Laravel Backend
└── [React App]     # React Frontend (root folder)
```

---

Happy Coding! 🎉
