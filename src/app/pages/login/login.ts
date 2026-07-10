import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  isLoginMode = true;
  erroMensagem = '';
  esconderSenha = true; 
  exibirModalLgpd = signal(false);

  constructor(private router: Router) {}

  voltarParaHome() {
    this.router.navigate(['/']);
  }

  toggleJanelaSenha() {
    this.esconderSenha = !this.esconderSenha;
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.erroMensagem = '';
    this.esconderSenha = true; 
  }

  abrirLgpd() {
    this.exibirModalLgpd.set(true);
  }

  fecharLgpd() {
    this.exibirModalLgpd.set(false);
  }

  onLogin(event: Event) {
    event.preventDefault();
    this.erroMensagem = '';

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);
    const user = formData.get('username') as string;
    const pass = formData.get('password') as string;
    
    const rememberMeInput = form.querySelector('input[name="rememberMe"]') as HTMLInputElement;
    const rememberMe = rememberMeInput ? rememberMeInput.checked : false;

    if (user === 'admin' && pass === '123456') {
      this.salvarSessao(user, rememberMe);
      this.router.navigate(['/dashboard']);
      return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioExiste = usuariosSalvos.find((u: any) => u.username === user && u.password === pass);

    if (usuarioExiste) {
      this.salvarSessao(user, rememberMe);
      this.router.navigate(['/dashboard']);
    } else {
      this.erroMensagem = 'Usuário ou senha incorretos!';
    }
  }

  onRegister(event: Event) {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const user = formData.get('regUsername') as string;
    const email = formData.get('regEmail') as string;
    const phone = formData.get('regPhone') as string;
    const pass = formData.get('regPassword') as string;

    if (pass.length < 6) {
      alert('A senha precisa ter pelo menos 6 caracteres!');
      return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    const jaExiste = usuariosSalvos.some((u: any) => u.username === user);
    if (jaExiste || user.toLowerCase() === 'admin') {
      alert('Este nome de usuário já está sendo usado!');
      return;
    }

    usuariosSalvos.push({ 
      username: user, 
      email: email, 
      phone: phone, 
      password: pass 
    });
    
    localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));
    this.isLoginMode = true; 
  }

  private salvarSessao(username: string, rememberMe: boolean) {
    if (rememberMe) {
      localStorage.setItem('usuarioLogado', username);
    } else {
      sessionStorage.setItem('usuarioLogado', username);
    }
  }
}