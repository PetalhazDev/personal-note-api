const errorMiddleware = require("./middleware/errorMiddleware");

// 1. Import Express
const express = require("express");

// 2. Import CORS
const cors = require("cors");

// 3. Import dotenv
require("dotenv").config();

// 4. Import database connection
const connectDB = require("./config/db");

//Import notes routes
const noteRoutes = require("./routes/noteRoutes");

// 5. Create Express application
const app = express();

// 6. Configure middleware
app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/notes", noteRoutes);

// Global error-handling middleware
app.use(errorMiddleware);

// Handle invalid JSON and other request errors
app.use((error, req, res, next) => {

    // Handle malformed JSON
    if (
        error instanceof SyntaxError &&
        error.status === 400 &&
        "body" in error
    ) {
        return res.status(400).json({
            message: "Invalid JSON format. Please check your request body."
        });
    }

    // Handle other unexpected errors
    res.status(error.status || 500).json({
        message: "An unexpected error occurred",
        error: error.message
    });
});

// 7. Homepage route
app.get("/", (req, res) => {
    res.send("Welcome to Personal Notes Management API");
});

// 8. API information route
app.get("/api", (req, res) => {
    res.json({
        message: "Personal Notes Management API is running",
        status: "success"
    });
});

// 9. Notes test route


// 10. Set server port
const PORT = process.env.PORT || 5000;

// 11. Create server startup function
const startServer = async () => {
    try {
        // Connect to MongoDB
        await connectDB();

        // Start Express server after database connection
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

// 12. Start application
startServer();