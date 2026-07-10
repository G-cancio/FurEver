import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  exibirModalLgpd = signal(false);

  abrirLgpd() {
    this.exibirModalLgpd.set(true);
  }

  fecharLgpd() {
    this.exibirModalLgpd.set(false);
  }
}
