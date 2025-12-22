import { Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list';
import { BookFormComponent } from './book-form/book-form';

export const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'books', component: BookListComponent },
  { path: 'books/create', component: BookFormComponent },
  { path: 'books/edit/:id', component: BookFormComponent }
];