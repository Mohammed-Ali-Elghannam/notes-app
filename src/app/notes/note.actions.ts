import { createAction, props } from "@ngrx/store";
import { Note } from "./notes.model";


export const addNote = createAction(
        "[Note Page] Add note",
        props<{note:Note}>()
);

export const updateNote = createAction(
        "[Note Page] Update Note",
        props<{updates:{id:string ; changes:Partial<Note>}}>()
);

export const deleteNote = createAction(
        "[Note Page] Delete Note",
        props<{id:string}>()
);

export const loadNotes = createAction(
        "[Note Api] Load Notes",
);

export const loadNotesSuccess = createAction(
        "[Note Api] Load Notes",
        props<{notes:Note[]}>()
);