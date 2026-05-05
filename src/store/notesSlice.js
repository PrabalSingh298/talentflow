// src/store/notesSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_BASE = "/api/v1";

// Load notes for a candidate
export const loadNotes = createAsyncThunk(
    "notes/load",
    async (candidateId) => {
        const response = await fetch(`${API_BASE}/notes?candidateId=${encodeURIComponent(candidateId)}`);
        if (!response.ok) {
            throw new Error("Failed to load notes");
        }
        return response.json();
    }
);

// Add a note
export const addNote = createAsyncThunk(
    "notes/add",
    async (note) => {
        const response = await fetch(`${API_BASE}/notes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error('Failed to add note');
        }
        return response.json();
    }
);

// Update a note
export const updateNote = createAsyncThunk(
    "notes/update",
    async (note) => {
        const response = await fetch(`${API_BASE}/notes/${note.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error("Failed to update note");
        }
        return response.json();
    }
);

// Delete a note
export const deleteNote = createAsyncThunk(
    "notes/delete",
    async (id) => {
        const response = await fetch(`${API_BASE}/notes/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error("Failed to delete note");
        }
        return id;
    }
);

const notesSlice = createSlice({
    name: "notes",
    initialState: {
        list: [],
        status: "idle",
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadNotes.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loadNotes.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.list = action.payload;
            })
            .addCase(loadNotes.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error?.message || "Failed to load notes";
            })
            .addCase(addNote.fulfilled, (state, action) => {
                state.list.push(action.payload);
            })
            .addCase(updateNote.fulfilled, (state, action) => {
                const index = state.list.findIndex((n) => n.id === action.payload.id);
                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            })
            .addCase(deleteNote.fulfilled, (state, action) => {
                state.list = state.list.filter((n) => n.id !== action.payload);
            });
    },
});


export default notesSlice.reducer;
