import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { ActionReducer, provideState, provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideEffects } from '@ngrx/effects';
import { noteReducer, notesFeatureKey } from './notes/notes.reducer';
import { localStorageSync } from 'ngrx-store-localstorage';
 

const keyToSync = [notesFeatureKey];

function localStorageSyncReducer(reducer:ActionReducer<any>):ActionReducer<any>{
  return localStorageSync({
    keys:keyToSync,
    rehydrate:true,
    storage:window.localStorage,
    removeOnUndefined:true
  })(reducer)
};

const metaReducers = [localStorageSyncReducer];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideState(notesFeatureKey,noteReducer),
    provideStore({},{metaReducers}),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideEffects()
]
};
