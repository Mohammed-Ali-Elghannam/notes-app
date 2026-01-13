
export interface Note {
        id:string;
        title:string;
        content:string;
};

export interface NoteState {
        notes: Note[];
        isLoading:boolean;
        error:string | null
};