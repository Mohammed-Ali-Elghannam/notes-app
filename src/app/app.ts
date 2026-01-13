import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BehaviorSubject, combineLatest, debounceTime, distinctUntilChanged, map, Observable, startWith } from 'rxjs';
import { Note } from './notes/notes.model';
import { Store } from '@ngrx/store';
import * as NoteActions from "../app/notes/note.actions"
import { selectAllNotes, selectNotesLoading } from './notes/notes.selectors';
import { v4 as uuidv4 } from "uuid";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule , FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'note-app';


  allNotes$! : Observable<Note[]>;
  isLoading$! : Observable<boolean>;
  filteredNotes$! : Observable<Note[]>;
  noteTitle:string = "";
  noteContent:string = "";
  searchTerm:string ="";
  editingNoteId: string | null = null;
  private store =inject(Store);

  private searchTermSubject = new BehaviorSubject<string>('');

  constructor(){
    this.allNotes$ = this.store.select(selectAllNotes);
    this.isLoading$ = this.store.select(selectNotesLoading);

    this.filteredNotes$ = combineLatest([
      this.allNotes$,
      this.searchTermSubject.asObservable().pipe(
        debounceTime(300),
        distinctUntilChanged(),
        startWith('')
      )
    ]).pipe(
      map(([notes , term]) => this.filterNotes(notes,term))
    );

  };

  filterNotes(notes:Note[] , term:string){
    if(!term) return notes;

    const lowerTerm = term.toLowerCase();
    return notes.filter(note => 
      note.title.toLowerCase().includes(lowerTerm) || 
      note.content.toLowerCase().includes(lowerTerm) 
    );
  };

  onSearchTermChanges(newSearchTerm:string){
    this.searchTerm = newSearchTerm;
    this.searchTermSubject.next(newSearchTerm);
  };

  addOrUpdateNote(){
    if(!this.noteTitle.trim() || !this.noteContent.trim()){
      alert("Note Title or Content can not be empty");
      return;
    }
    if(this.editingNoteId){
      const updates ={
        id: this.editingNoteId,
        changes: {title:this.noteTitle , content: this.noteContent}
      };
      this.store.dispatch(NoteActions.updateNote({updates}));
    }else{
      const newNote:Note ={
        id: uuidv4(),
        title: this.noteTitle,
        content:this.noteContent
      };
      this.store.dispatch(NoteActions.addNote({note:newNote}));
    }
    this.resetForm();
  };

  editNote(note:Note){
    this.editingNoteId = note.id;
    this.noteTitle = note.title;
    this.noteContent = note.content;
  };

  cancelEdit(){
    this.resetForm();
  };

  deleteNote(id:string){
    if(confirm("Are you sure to delete this note ?")){
      this.store.dispatch(NoteActions.deleteNote({id}));
    }
  };

  resetForm(){
    this.editingNoteId = null;
    this.noteContent= "";
    this.noteTitle = "";
  };
}
