import { createFeatureSelector, createSelector } from "@ngrx/store";
import { NoteState } from "./notes.model";
import { notesFeatureKey } from "./notes.reducer";


export const selectNotesState = createFeatureSelector<NoteState>(notesFeatureKey);

export const selectAllNotes = createSelector(
        selectNotesState,
        (state : NoteState) => state.notes
);

export const selectNotesLoading = createSelector(
        selectNotesState,
        (state : NoteState) => state.isLoading
);