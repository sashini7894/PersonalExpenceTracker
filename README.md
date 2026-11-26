
    Personal Expense Tracker

Mobile Application Development – Practical Tutorial 08 (Local Relational Storage with SQLite) 
University of Kelaniya

Overview

   Personal Expense Tracker is a React Native (Expo) mobile application that uses local relational storage ('expo-sqlite') to record, view, update, delete, filter, and search personal expenses offline. It also calculates real-time total spending overall or per category.

Features

     Add & Edit Expenses: Create new expense entries with a title, amount, category ('Food', 'Transport', 'Bills', 'Other'), and automatic date ('YYYY-MM-DD'), or       tap any expense card to update it.
     Delete Expenses: Remove unwanted expense records from SQLite and refresh the list immediately.
     Category Filtering & Search: Filter expenses by category ('All', 'Food', 'Transport', 'Bills', 'Other') and search by title.
     Real-Time Totals: Dynamically computes total spending using SQL aggregate queries ('SUM') based on the active filter and search query.
     Input Validation & Parameterized Queries: Validates inputs before saving and uses '?' placeholders to prevent SQL injection.

Project Structure

PersonalExpenceTracker/
├── app/
│   ├── _layout.tsx        # Wraps the app with SQLiteProvider and initializes the database
│   └── index.tsx          # Main Expense Tracker UI and state/CRUD handlers
├── db/
│   └── database.ts        # SQLite schema initialization and parameterized CRUD/SUM queries
├── Output_Screens/        # Application output screenshots
└── README.md
