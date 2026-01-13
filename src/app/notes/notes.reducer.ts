import { createReducer, on } from "@ngrx/store";
import { NoteState } from "./notes.model";
import * as NoteActions from "./note.actions"


export const notesFeatureKey = 'notes';

export const initialNotesState:NoteState ={
        notes:[],
        isLoading:false,
        error:null
};

export const noteReducer = createReducer(
        initialNotesState,
        on(NoteActions.addNote,(state,{note})=>({
                ...state,
                notes:[...state.notes,note]
        })),

        on(NoteActions.updateNote,(state,{updates})=>({
                ...state,
                notes: state.notes.map(note =>
                        note.id === updates.id ? {...note, ...updates.changes} : note
                )
        })),

        on(NoteActions.deleteNote,(state,{id})=>({
                ...state,
                notes: state.notes.filter(note => note.id !== id)
        })),

        on(NoteActions.loadNotes,(state)=>({
                ...state,
                isLoading:true
        })),

        on(NoteActions.loadNotesSuccess,(state,{notes})=>({
                ...state,
                isLoading:false,
                notes: notes
        })),
)


