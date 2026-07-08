import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Header } from '../../components/header/header'; // Verifique se o caminho das pastas está correto
import { Footer } from '../../components/footer/footer'; // Verifique se o caminho das pastas está correto

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [Header, Footer], // Adicione Header e Footer aqui
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class Landing {
  constructor(private router: Router) {}

  irParaLogin() {
    this.router.navigate(['/login']);
  }
}