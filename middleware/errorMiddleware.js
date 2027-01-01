// Handle invalid JSON and other application errors
const errorMiddleware = (error, req, res, next) => {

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

    // Handle unexpected errors
    const statusCode = error.status || 500;

    res.status(statusCode).json({
        message: "An unexpected error occurred",
        error: process.env.NODE_ENV === "production"
            ? "Internal server error"
            : error.message
    });
};

// Export middleware
module.exports = errorMiddleware;