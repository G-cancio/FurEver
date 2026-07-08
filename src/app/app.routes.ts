import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing'; // <-- Importa a nova página anterior
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Landing }, // <-- Rota inicial '/' agora carrega a Landing Page
  { path: 'login', component: Login }
];