const mongoose = require("mongoose");
// Import the Note Model
const Note = require("../models/Note");


// Create a new note
const createNote = async (req, res) => {
    try {
        // Check whether request body exists
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Please provide note information"
            });
        }

        // Extract note information
        const { title, content, category, tags, isPinned } = req.body;

        // Check whether title is provided
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "A valid note title is required"
            });
        }

        // Check whether content is provided
        if (typeof content !== "string" || !content.trim()) {
            return res.status(400).json({
                message: "Valid note content is required"
            });
        }

        // Create a new note
        const newNote = await Note.create({
            title,
            content,
            category,
            tags,
            isPinned
        });

        // Return successful response
        res.status(201).json({
            message: "Note created successfully",
            note: newNote
        });

    } catch (error) {

        // Handle validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                error: error.message
            });
        }

        // Handle unexpected errors
        res.status(500).json({
            message: "Failed to create note",
            error: error.message
        });
    }
};

// Get all notes with search, filtering, sorting and pagination
const getAllNotes = async (req, res) => {
    try {
        // Get query parameters from the URL
        const { search, category, pinned, sort } = req.query;

        // Get pagination parameters
        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1),
            100
        );

        // Calculate how many notes to skip
        const skip = (page - 1) * limit;

        // Create an empty query object
        let query = {};

        // Search notes by title or content
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } }
            ];
        }

        // Filter notes by category
        if (category) {
            query.category = category;
        }

        // Filter notes by pinned status
        if (pinned === "true" || pinned === "false") {
            query.isPinned = pinned === "true";
        }

        // Set default sorting: newest notes first
        let sortOption = { createdAt: -1 };

        // Sort oldest notes first when requested
        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        // Count all notes matching the filters
        const totalNotes = await Note.countDocuments(query);

        // Calculate the total number of pages
        const totalPages = Math.ceil(totalNotes / limit);

        // Retrieve notes using sorting and pagination
        const notes = await Note.find(query)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        // Send successful response
        res.status(200).json({
            message: "Notes retrieved successfully",
            totalNotes,
            totalPages,
            currentPage: page,
            limit,
            notes
        });

    } catch (error) {

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Validation failed",
            error: error.message
        });
    }

    // Handle unexpected errors
    res.status(500).json({
        message: "Failed to create note",
        error: error.message
    });
}
};


// Get a single note by ID
const getSingleNote = async (req, res) => {
    try {
        // Get note ID from URL
        const noteId = req.params.id;

        // Check whether the ID is valid
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        // Find note in MongoDB
        const note = await Note.findById(noteId);

        // Check whether note exists
        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        // Return the note
        res.status(200).json({
            message: "Note retrieved successfully",
            note: note
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve note",
            error: error.message
        });
    }
};

// Update an existing note
const updateNote = async (req, res) => {
    try {
        // Get note ID from URL
        const noteId = req.params.id;

        // Define the fields users are allowed to update
const allowedFields = [
    "title",
    "content",
    "category",
    "tags",
    "isPinned"
];

// Create an empty object for approved updates
const updates = {};

// Copy only approved fields from the request
allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
    }
});

// Check whether the user provided an allowed field
if (Object.keys(updates).length === 0) {
    return res.status(400).json({
        message: "No valid fields provided for update"
    });
}

        // Check whether the ID is valid
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        // Find and update the note
        const updatedNote = await Note.findByIdAndUpdate(
            noteId,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        // Check whether note exists
        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        // Return updated note
        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (error) {

        // Handle validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                error: error.message
            });
        }

        // Handle unexpected errors
        res.status(500).json({
            message: "Failed to update note",
            error: error.message
        });
    }
};

// Delete an existing note

const deleteNote = async (req, res) => {
    try {
        // Get note ID from URL
        const noteId = req.params.id;

        // Check whether the ID is valid
        if (!mongoose.Types.ObjectId.isValid(noteId)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        // Find and delete the note
        const deletedNote = await Note.findByIdAndDelete(noteId);

        // Check whether note exists
        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        // Return successful response
        res.status(200).json({
            message: "Note deleted successfully",
            note: deletedNote
        });

    } catch (error) {
        // Handle unexpected errors
        res.status(500).json({
            message: "Failed to delete note",
            error: error.message
        });
    }
};

// Export all controller functions
module.exports = {
    createNote,
    getAllNotes,
    getSingleNote,
    updateNote,
    deleteNote
};