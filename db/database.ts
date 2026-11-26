import * as SQLite from 'expo-sqlite';

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
}

// 1. Initialize Database & Create Table
export async function initDatabase(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

// 2. CREATE: Insert a new expense with validation
export async function addExpense(
  db: SQLite.SQLiteDatabase,
  title: string,
  amount: number,
  category: string
) {
  if (!title.trim() || isNaN(amount) || amount <= 0 || !category.trim()) {
    throw new Error('Invalid expense input values');
  }

  const date = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
  const result = await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title.trim(), amount, category.trim(), date]
  );
  return result.lastInsertRowId;
}

// 3. READ: Get expenses filtered by category and search query
export async function getFilteredExpenses(
  db: SQLite.SQLiteDatabase,
  category: string,
  searchQuery: string
): Promise<Expense[]> {
  let query = 'SELECT * FROM expenses WHERE 1=1';
  const params: any[] = [];

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (searchQuery && searchQuery.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push(`%${searchQuery.trim()}%`);
  }

  query += ' ORDER BY id DESC';

  return await db.getAllAsync<Expense>(query, params);
}

// 4. READ (Aggregate): Get total amount filtered by category and search query
export async function getFilteredTotal(
  db: SQLite.SQLiteDatabase,
  category: string,
  searchQuery: string
): Promise<number> {
  let query = 'SELECT SUM(amount) as total FROM expenses WHERE 1=1';
  const params: any[] = [];

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (searchQuery && searchQuery.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push(`%${searchQuery.trim()}%`);
  }

  const result = await db.getFirstAsync<{ total: number | null }>(query, params);
  return result?.total ?? 0;
}

// 5. UPDATE: Update an existing expense
export async function updateExpense(
  db: SQLite.SQLiteDatabase,
  id: number,
  title: string,
  amount: number,
  category: string
) {
  if (!title.trim() || isNaN(amount) || amount <= 0 || !category.trim()) {
    throw new Error('Invalid expense input values');
  }

  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title.trim(), amount, category.trim(), id]
  );
}

// 6. DELETE: Delete an expense by ID
export async function deleteExpense(db: SQLite.SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}