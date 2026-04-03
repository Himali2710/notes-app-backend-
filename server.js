const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));

// Schema
const noteSchema = new mongoose.Schema({
    title: String,
    desc: String,
});

const Note = mongoose.model("Note", noteSchema);

// Routes

// Create
app.post("/notes", async (req, res) => {
    const note = await Note.create(req.body);
    res.json(note);
});

// Read
app.get("/notes", async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

// Delete
app.delete("/notes/:id", async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));