const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState >= 1) {
            console.log("Using existing DB connection");
            return;
        }
        mongoose.set('strictQuery', false);
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
    } catch (error) {
        console.error('DB connection error:', error);
        throw error;
    }
};

module.exports = { connectDB };
