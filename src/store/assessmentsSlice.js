// src/store/assessmentsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_BASE = "/api/v1";

export const loadAssessments = createAsyncThunk("assessments/loadAll", async () => {
    const response = await fetch(`${API_BASE}/assessments`);
    if (!response.ok) {
        throw new Error("Failed to load assessments");
    }
    return response.json();
});

export const loadAssessment = createAsyncThunk("assessments/load", async (jobId) => {
    const response = await fetch(`${API_BASE}/assessments/${jobId}`);
    if (!response.ok) {
        throw new Error('Failed to load assessment');
    }
    return response.json();
});

// New: Thunk to save a NEW assessment (POST)
export const saveNewAssessment = createAsyncThunk("assessments/saveNew", async (assessment) => {
    const response = await fetch(`${API_BASE}/assessments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(assessment),
    });
    if (!response.ok) {
        throw new Error('Failed to save assessment');
    }
    return response.json();
});

export const saveAssessment = createAsyncThunk("assessments/save", async (assessment) => {
    const response = await fetch(`${API_BASE}/assessments/${assessment.jobId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(assessment),
    });
    if (!response.ok) {
        throw new Error('Failed to save assessment');
    }
    return response.json();
});

const assessmentsSlice = createSlice({
    name: "assessments",
    initialState: {
        list: [],
        current: null,
        status: "idle",
        error: null,
    },
    reducers: {
        clearAssessment: (state) => {
            state.current = null;
            state.status = 'idle';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadAssessments.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loadAssessments.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.list = action.payload;
            })
            .addCase(loadAssessments.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error?.message || "Failed to load assessments";
                state.list = [];
            })
            .addCase(loadAssessment.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loadAssessment.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.current = action.payload;
            })
            .addCase(loadAssessment.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error?.message || "Failed to load assessment";
                state.current = null;
            })
            // New: Handle saving a new assessment
            .addCase(saveNewAssessment.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.current = action.payload;
            })
            .addCase(saveNewAssessment.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error?.message || "Failed to save assessment";
            })
            .addCase(saveAssessment.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.current = action.payload;
            })
            .addCase(saveAssessment.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error?.message || "Failed to save assessment";
            });
    },
});

export const { clearAssessment } = assessmentsSlice.actions;

export default assessmentsSlice.reducer;
