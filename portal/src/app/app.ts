import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './portal/header/header';
import { Home } from './portal/home/home';
import { Footer } from './portal/footer/footer';
import { Autor } from './pages/autor/autor';
import { Tutoriais } from './pages/tutoriais/tutoriais';
import { Documentacao } from './pages/documentacao/documentacao';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,Header,Home,Footer,RouterLink,Autor,Tutoriais,Documentacao],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = signal('meu-app');
}
