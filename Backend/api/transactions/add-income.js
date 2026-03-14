import { connectDB } from '../../db/db.js';
import { addIncome } from '../../controllers/income.js';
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

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await connectDB();
    
    // Run protect middleware (modified to support callback)
    protect(req, res, () => {
      addIncome(req, res);
    });
  } catch (error) {
    console.error('Add income error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
}
