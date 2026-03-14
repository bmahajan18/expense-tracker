import { connectDB } from '../../db/db.js';
import protect from '../../middleware/auth.js';
import User from '../../models/userModel.js';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*'); 
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await connectDB();
    
    // Run protect middleware
    protect(req, res, () => {
      // If protect passes, send user
      User.findById(req.user.id).select('-password').then(user => {
        if (!user) {
          return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
      }).catch(error => {
        res.status(500).json({ message: 'Server Error' });
      });
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
}
