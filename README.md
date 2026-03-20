# Golf Charity Subscription Platform MVP

This is a complete, runnable MVP for the Golf Charity Subscription Platform, built using React (Vite), Node.js (Express), and MySQL. It focuses on a clean architecture, functional logic, and the specific guidelines provided in the PRD (avoiding over-engineering, 3rd party integrations, and complex CSS libraries).

## Features Included
- **Auth System**: JWT-based Signup/Login.
- **Subscription Engine**: Mock Stripe modal with Monthly/Yearly plans.
- **Score Management**: Rolling 5-score Stableford tracking.
- **Charity System**: Selection and percentage commitment (Min 10%).
- **Draw Engine**: 5-match random generator with simple matching output.
- **Dashboards**: Separate views for Subscribers and Administrators.

## Setup Instructions

### 1. Database Setup (MySQL)
Ensure MySQL is running on your machine. Create the database and tables using the provided schema script in the root directory:
```bash
mysql -u root -p < schema.sql
```
*If your MySQL instance uses a different user/password, update `server/.env` accordingly.*

### 2. Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the API Server:
   ```bash
   node server.js
   ```
   *The server runs on `http://localhost:5000`.*

### 3. Frontend Setup
1. In a new terminal, navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```
   *The application will launch on `http://localhost:5173`.*

## System Testing Guide
1. Go to `http://localhost:5173/signup` and create a new account.
2. Login to the application.
3. On the Dashboard, click "Subscribe" to process a dummy payment. Once your status becomes "Active", the system unlocks core features.
4. Add 6 golf scores ranging from 1-45. You will see that only the 5 most recent are kept (the oldest is automatically deleted).
5. Update your charity and sliding scale percentage.
6. To test the Admin component, update the database directly:
   `UPDATE users SET is_admin = 1 WHERE email = 'your-email@example.com';`
   Then hit "Logout" and log back in to see the "Admin Panel" button.
7. Click "Run Monthly Draw" in the Admin Panel to generate 5 numbers.
8. Go back to the Dashboard to see your "Winnings Summary".
