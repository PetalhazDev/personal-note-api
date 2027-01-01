// Import Mongoose
const mongoose = require("mongoose");

// Create database connection function
const connectDB = async () => {
    try {
        // Connect to MongoDB Atlas
        await mongoose.connect(process.env.MONGO_URI);

        // Display success message
        console.log("MongoDB connected successfully");

    } catch (error) {
        // Display error message if connection fails
        console.error("MongoDB connection failed:", error.message);

        // Pass the error to the calling function
        throw error;
    }
};

// Export the connection function
module.exports = connectDB;