const express = require("express");
const router = express.Router();
const Note = require("./note");

// CREATE
router.post("/add", async (req, res) => {
  const note = new Note(req.body);
  await note.save();
  res.json(note);
});

// READ
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(note);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

module.exports = router;