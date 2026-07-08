import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  isLoginMode = true;

  // Alterna entre tela de Login e de Cadastro
  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  // Lógica de Login
  onLogin(event: Event) {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const user = formData.get('username') as string;
    const pass = formData.get('password') as string;
    const rememberMe = formData.get('rememberMe') !== null;

    // 1. Validar Admin Padrão
    if (user === 'admin' && pass === '123456') {
      this.salvarSessao(user, rememberMe);
      alert('Bem-vindo, Administrador! 🐾');
      // Próximo passo: Redirecionar para Home
      return;
    }

    // 2. Validar Usuários do LocalStorage
    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioExiste = usuariosSalvos.find((u: any) => u.username === user && u.password === pass);

    if (usuarioExiste) {
      this.salvarSessao(user, rememberMe);
      alert(`Que bom te ver de volta, ${user}! 🐾`);
      // Próximo passo: Redirecionar para Home
    } else {
      alert('Usuário ou senha incorretos!');
    }
  }

  // Lógica de Cadastro
  onRegister(event: Event) {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const user = formData.get('regUsername') as string;
    const pass = formData.get('regPassword') as string;

    if (pass.length < 6) {
      alert('A senha precisa ter pelo menos 6 caracteres!');
      return;
    }

    const usuariosSalvos = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    // Evitar usuários com o mesmo nome
    const jaExiste = usuariosSalvos.some((u: any) => u.username === user);
    if (jaExiste || user === 'admin') {
      alert('Este nome de usuário já está sendo usado!');
      return;
    }

    // Adiciona e salva no LocalStorage
    usuariosSalvos.push({ username: user, password: pass });
    localStorage.setItem('usuarios', JSON.stringify(usuariosSalvos));

    alert('Cadastro realizado com sucesso! Agora faça o seu login.');
    this.isLoginMode = true; // Volta para o modo login automaticamente
  }

  // Salva o estado de conexão baseado no "Sempre conectado"
  private salvarSessao(username: string, rememberMe: boolean) {
    if (rememberMe) {
      localStorage.setItem('usuarioLogado', username);
    } else {
      sessionStorage.setItem('usuarioLogado', username);
    }
  }
}