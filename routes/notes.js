import express from "express";
import fs from "fs/promises";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const app = express()
const __dirname = dirname(fileURLToPath(import.meta.url))
const filePath = path.join(__dirname, "../data/notes.json")

app.use(express.json())


async function getAllNotes(req,res) {
    try {
    const readNotes = await fs.readFile(filePath, "utf8")
    const allNotes = JSON.parse(readNotes)
    res.status(200).json(allNotes);
    } catch (error) {
        res.status(500).json({ error: "Failed to read notes" });
    }
}

async function returnOneNote(req,res) {
    try {
    const readNotes = await fs.readFile(filePath, "utf8")
    const allNotes = JSON.parse(readNotes)
    const findNote = allNotes.find((i) => i.id === req.params.id)
    if (!findNote) {
        return res.status(404).json({ error: "Note not found" });
    }
    res.status(200).json(findNote);
    } catch (error) {
        res.status(500).json({error: "Failed to return specified note"})
    }
}

async function createNote(req,res) {
    try {
    const {title, body} = req.body
    if (!title || !body) {
        return res.status(400).json({ error: "Title and body are required" });
    }
    const readNotes = await fs.readFile(filePath, "utf8")
    const allNotes = JSON.parse(readNotes)
    const newNote = {
        id: Date.now().toString(),
        title: req.body.title,
        body: req.body.body,
        timeCreated: new Date().toLocaleTimeString()
    }
    allNotes.push(newNote)
    await fs.writeFile(filePath,JSON.stringify(allNotes,null,2))
    res.status(201).json(newNote)
    } catch (error) {
        console.log(error)
        res.status(500).json({error: "Failed to create note"})
    }
}

async function updateNote(req, res) {
  try {
    const readNotes = await fs.readFile(filePath, "utf8")
    const allNotes = JSON.parse(readNotes)
    const editNote = allNotes.find((note) => note.id === req.params.id)
    if (!editNote) {
    return res.status(404).json({ error: "Note not found" })
    }
    if (req.body.title) editNote.title = req.body.title
    if (req.body.body) editNote.body = req.body.body
    if (req.body.status !== undefined) editNote.status = req.body.status
    await fs.writeFile(filePath, JSON.stringify(allNotes, null, 2))
    res.status(200).json(editNote)
} catch (error) {
    res.status(500).json({ error: "Failed to update note" })
  }
}

async function deleteNote(req, res) {
  try {
    const readNotes = await fs.readFile(filePath, "utf8")
    const allNotes = JSON.parse(readNotes)
    const filteredNotes = allNotes.filter((n) => n.id !== req.params.id)
    if (filteredNotes.length === allNotes.length) {
      return res.status(404).json({ error: "Note not found" })
    }
    await fs.writeFile(filePath, JSON.stringify(filteredNotes, null, 2))
    res.status(200).json({ message: "Note deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: "Failed to delete note" })
  }
}

app.get("/api/notes", getAllNotes)

app.get("/api/notes/:id", returnOneNote)

app.post("/api/notes", createNote)

app.put("/api/notes/:id", updateNote)

app.delete("/api/notes/:id", deleteNote)

export default app