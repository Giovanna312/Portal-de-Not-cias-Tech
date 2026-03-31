import { Routes } from '@angular/router';
import { Home } from './portal/home/home';
import { Documentacao } from './pages/documentacao/documentacao';
import { Tutoriais } from './pages/tutoriais/tutoriais';
import { Autor } from './pages/autor/autor';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'tutoriais', component: Tutoriais },
  { path: 'documentacao', component: Documentacao },
  { path: 'autor', component: Autor },
];
