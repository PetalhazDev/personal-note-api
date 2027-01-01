// 1. Import Mongoose
const mongoose = require("mongoose");

// 2. Create Note Schema
const noteSchema = new mongoose.Schema({

    // Note title
    title: {
        type: String,
        required: [true, "Please provide a note title"],
        trim: true,
        minlength: [3, "Title must contain at least 3 characters"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },

    // Note content
    content: {
        type: String,
        required: [true, "Please provide note content"],
        trim: true,
        minlength: [5, "Content must contain at least 5 characters"]
    },

    // Note category
    category: {
        type: String,
        default: "General",
        trim: true,
        maxlength: [50, "Category cannot exceed 50 characters"]
    },

    // Note tags
    tags: {
        type: [String],
        default: []
    },

    // Pin note
    isPinned: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

// 3. Create Note Model
const Note = mongoose.model("Note", noteSchema);

// 4. Export Note Model
module.exports = Note;