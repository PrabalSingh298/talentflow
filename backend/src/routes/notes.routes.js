import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createNote,
  deleteNote,
  listNotes,
  updateNote,
} from "../controllers/notes.controller.js";

const notesRouter = Router();

notesRouter.get("/", asyncHandler(listNotes));
notesRouter.post("/", asyncHandler(createNote));
notesRouter.patch("/:id", asyncHandler(updateNote));
notesRouter.delete("/:id", asyncHandler(deleteNote));

export default notesRouter;
