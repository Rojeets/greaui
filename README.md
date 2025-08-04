Grea

Full-stack application with a Laravel backend and React frontend.

------------------------------------------------------------
1. Clone the Repository
------------------------------------------------------------

git clone https://github.com/Rojeets/Grea.git
cd Grea

------------------------------------------------------------
2. Backend Setup (Laravel)
------------------------------------------------------------

cd backend

# Install PHP dependencies
composer install

# Copy .env file
cp .env.example .env

# Edit the .env file with your DB settings (DB_DATABASE, DB_USERNAME, DB_PASSWORD)

# Generate application key
php artisan key:generate

# Run migrations and seeders
php artisan migrate --seed

# Serve the backend
php artisan serve

# Laravel backend will run at http://127.0.0.1:8000

------------------------------------------------------------
3. Frontend Setup (React)
------------------------------------------------------------

# Open a new terminal and go back to the main folder
cd ..

# Install Node.js dependencies
npm install

# Start the React development server
npm start

# React frontend will run at http://localhost:3000

------------------------------------------------------------
4. Notes
------------------------------------------------------------

- Ensure PHP, Composer, Node.js, and npm are installed on your system.
- Make sure your MySQL or other database server is running and credentials in `.env` are correct.
- Run backend and frontend servers at the same time in separate terminals.

------------------------------------------------------------
5. Project Structure
------------------------------------------------------------

Grea/
├── backend/        => Laravel backend
└── (root folder)   => React frontend

------------------------------------------------------------
Happy Coding! 🚀
