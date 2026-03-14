import { connectDB } from '../../db/db.js';
import { deleteExpense } from '../../controllers/expense.js';
import protect from '../../middleware/auth.js';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'DELETE') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await connectDB();
    protect(req, res, () => {
      deleteExpense(req, res);
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
}
