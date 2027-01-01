
// 1. Import Express
const express = require("express");

// 2. Create an Express Router
const router = express.Router();

// Import Note Controller functions
const {
    createNote,
    getAllNotes,
    getSingleNote,
    updateNote,
    deleteNote
} = require("../controllers/noteController");


// GET - Retrieve all notes
router.get("/", getAllNotes);

// POST - Create a new note
router.post("/", createNote);

// GET - Retrieve a single note
router.get("/:id", getSingleNote);

// PUT - Update an existing note
router.put("/:id", updateNote);

// DELETE - Delete an existing note
router.delete("/:id", deleteNote);

// Export the router
module.exports = router;



