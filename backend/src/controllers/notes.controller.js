import Candidate from "../models/Candidate.js";
import Note from "../models/Note.js";

function toClientNote(noteDoc) {
  if (!noteDoc) return null;

  return {
    id: String(noteDoc._id),
    candidateId: String(noteDoc.candidate),
    text: noteDoc.body,
    mentions: noteDoc.mentions || [],
    createdAt: noteDoc.createdAt,
    updatedAt: noteDoc.updatedAt,
  };
}

export async function listNotes(req, res) {
  const { candidateId } = req.query;
  if (!candidateId) {
    return res.status(400).json({ message: "candidateId query param is required" });
  }

  const notes = await Note.find({ candidate: candidateId })
    .sort({ createdAt: 1 })
    .lean();

  return res.status(200).json(notes.map(toClientNote));
}

export async function createNote(req, res) {
  const payload = req.body || {};
  if (!payload.candidateId || !payload.text) {
    return res
      .status(400)
      .json({ message: "candidateId and text are required to create a note" });
  }

  const candidateExists = await Candidate.findById(payload.candidateId).lean();
  if (!candidateExists) {
    return res.status(404).json({ message: "Candidate not found" });
  }

  const note = await Note.create({
    candidate: payload.candidateId,
    body: payload.text,
    mentions: Array.isArray(payload.mentions) ? payload.mentions : [],
  });

  return res.status(201).json(toClientNote(note.toObject()));
}

export async function updateNote(req, res) {
  const updates = {};
  if (typeof req.body.text === "string") {
    updates.body = req.body.text;
  }
  if (Array.isArray(req.body.mentions)) {
    updates.mentions = req.body.mentions;
  }

  const updated = await Note.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) {
    return res.status(404).json({ message: "Note not found" });
  }

  return res.status(200).json(toClientNote(updated));
}

export async function deleteNote(req, res) {
  const deleted = await Note.findByIdAndDelete(req.params.id).lean();
  if (!deleted) {
    return res.status(404).json({ message: "Note not found" });
  }
  return res.status(200).json({ success: true, id: req.params.id });
}
