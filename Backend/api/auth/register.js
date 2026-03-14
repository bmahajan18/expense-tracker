import { connectDB } from '../../db/db.js';
import { register } from '../../controllers/auth.js';
import cors from '../../middleware/cors.js'; // will create later

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*'); // Update later to specific frontend domain
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  try {
    await connectDB();
    return register(req, res);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
}
