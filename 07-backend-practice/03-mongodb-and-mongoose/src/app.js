import express from "express";
import noteModel from "./models/note.model.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Server is running successfully",
  });
});

// POST /notes - Create a note
app.post("/notes", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        status: false,
        message: "title and description both are required",
      });
    }

    const newNote = await noteModel.create({
      title,
      description,
    });

    return res.status(201).json({
      status: true,
      message: "Note created successfully",
      data: {
        id: newNote._id,
        title: newNote.title,
        description: newNote.description,
      },
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
});

// GET /notes - Get all notes
app.get("/notes", async (req, res) => {
  try {
    const notes = await noteModel.find();

    return res.status(200).json({
      message: "Notes fetched successfully",
      notes,
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
});

// GET /notes/:id - Get a single note
app.get("/notes/:noteId", async (req, res) => {
  try {
    const { noteId } = req.params;

    const note = await noteModel.findById(noteId);

    return res.status(200).json({
      status: true,
      message: "Note fetched successfully",
      note,
    });
  } catch (error) {
    return res.status(400).json({
      status: true,
      message: error.message,
    });
  }
});

// PATCH /notes/:noteId - Update a note property
app.patch("/notes/:noteId", async (req, res) => {
  try {
    const { noteId } = req.params;

    const { description } = req.body;

    if (!description) throw new Error("Description is required");

    const updatedDescription = description;

    await noteModel.findByIdAndUpdate(noteId, {
      description: updatedDescription,
    });

    return res.status(200).json({
      status: true,
      message: "Note description update successfully",
    });
  } catch (error) {
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
});

// DELETE /notes - Delete all notes
app.delete("/notes", async (req, res) => {
  try {
    const deletedNotes = await noteModel.deleteMany({});

    return res.status(200).json({
      status: true,
      message: "All notes deleted successfully",
      deletedNotes,
    });
  } catch (error) {
    return res.status(400).json({
      status: true,
      message: error.message,
    });
  }
});

// DELETE /notes/:id - Delete a note
app.delete("/notes/:noteId", async (req, res) => {
  try {
    const { noteId } = req.params;

    const deletedNote = await noteModel.findByIdAndDelete(noteId);

    return res.status(200).json({
      status: true,
      message: "Note Deleted successfully",
      deletedNote,
    });
  } catch (error) {
    return res.status(400).json({
      status: true,
      message: error.message,
    });
  }
});

export default app;
