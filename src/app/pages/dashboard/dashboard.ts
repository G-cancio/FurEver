import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Footer } from '../../components/footer/footer';

interface Pet {
  id: number;
  nome: string;
  tipo: 'Cachorro' | 'Gato' | 'Coelho' | 'Roedor' | 'Ave' | 'Réptil' | 'Exótico';
  raca: string;
  idadeCategoria: 'filhote' | 'adulto';
  idade: string; 
  genero: 'Macho' | 'Fêmea';
  imagem: string;
  preco: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Footer],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {
  indiceAtivo = signal<number>(0);
  intervaloId: any = null;

  abaAtiva = signal<'pets' | 'perfil'>('pets');
  usuarioLogado = signal<any>(null);
  mensagemSucessoPerfil = signal<string>('');
  mensagemAdocao = signal<string>(''); 

  petsDestaque: Pet[] = [
    
    // --- CACHORROS ---
    { id: 1, nome: 'Thor', tipo: 'Cachorro', raca: 'Husky Siberiano', idadeCategoria: 'filhote', idade: '2 meses', genero: 'Macho', imagem: '/pet-1-thor.jpg', preco: 3500.00 },
    { id: 2, nome: 'Maia', tipo: 'Cachorro', raca: 'Border Collie', idadeCategoria: 'filhote', idade: '5 meses', genero: 'Fêmea', imagem: '/pet-2-maia.jpg', preco: 2800.00 },
    { id: 3, nome: 'Cacau', tipo: 'Cachorro', raca: 'Dachshund', idadeCategoria: 'adulto', idade: '14 meses', genero: 'Fêmea', imagem: '/pet-3-cacau.jpg', preco: 1500.00 },

    // --- GATOS ---
    { id: 4, nome: 'Chico', tipo: 'Gato', raca: 'SRD', idadeCategoria: 'adulto', idade: '11 meses', genero: 'Macho', imagem: '/pet-4-chico.jpg', preco: 300.00 },
    { id: 5, nome: 'Mia', tipo: 'Gato', raca: 'Ragdoll', idadeCategoria: 'filhote', idade: '4 meses', genero: 'Fêmea', imagem: '/pet-5-mia.jpg', preco: 4200.00 },
    { id: 6, nome: 'Garfield', tipo: 'Gato', raca: 'SRD', idadeCategoria: 'adulto', idade: '12 meses', genero: 'Macho', imagem: '/pet-6-garfield.jpg', preco: 250.00 },

    // --- COELHOS ---
    { id: 7, nome: 'Paçoca', tipo: 'Coelho', raca: 'Mini Lop', idadeCategoria: 'adulto', idade: '6 meses', genero: 'Macho', imagem: '/pet-7-pacoca.jpg', preco: 450.00 },
    { id: 8, nome: 'Lilo', tipo: 'Coelho', raca: 'Holândes', idadeCategoria: 'filhote', idade: '3 meses', genero: 'Fêmea', imagem: '/pet-8-lilo.jpg', preco: 380.00 },

    // --- ROEDORES ---
    { id: 9, nome: 'Amendoim', tipo: 'Roedor', raca: 'Hamster Anão Russo', idadeCategoria: 'filhote', idade: '2 meses', genero: 'Macho', imagem: '/pet-9-amendoim.jpg', preco: 60.00 },
    { id: 10, nome: 'Cookie', tipo: 'Roedor', raca: 'Chinchila', idadeCategoria: 'adulto', idade: '9 meses', genero: 'Fêmea', imagem: '/pet-10-cookie.jpg', preco: 700.00 },

    // --- AVES ---
    { id: 11, nome: 'Pipio', tipo: 'Ave', raca: 'Calopsita Silvestre', idadeCategoria: 'filhote', idade: '3 meses', genero: 'Macho', imagem: '/pet-11-pipio.jpg', preco: 250.00 },
    { id: 12, nome: 'Louro', tipo: 'Ave', raca: 'Papagaio-verdadeiro', idadeCategoria: 'adulto', idade: '2 anos', genero: 'Macho', imagem: '/pet-12-louro.jpg', preco: 3500.00 },
    { id: 13, nome: 'Sol', tipo: 'Ave', raca: 'Canário-belga', idadeCategoria: 'adulto', idade: '15 meses', genero: 'Macho', imagem: '/pet-13-sol.jpg', preco: 180.00 },
    { id: 14, nome: 'Azeitona', tipo: 'Ave', raca: 'Periquito Australiano', idadeCategoria: 'filhote', idade: '6 meses', genero: 'Fêmea', imagem: '/pet-14-azeitona.jpg', preco: 90.00 },

    // --- RÉPTEIS ---
    { id: 15, nome: 'Zeca', tipo: 'Réptil', raca: 'Jabuti-piranga', idadeCategoria: 'adulto', idade: '4 anos', genero: 'Macho', imagem: '/pet-15-zeca.jpg', preco: 1800.00 },
    { id: 16, nome: 'Spike', tipo: 'Réptil', raca: 'Iguana-verde', idadeCategoria: 'filhote', idade: '7 meses', genero: 'Macho', imagem: '/pet-16-spike.jpg', preco: 1200.00 },
    { id: 17, nome: 'Yoda', tipo: 'Réptil', raca: 'Gecko (Lagartixa-leopardo)', idadeCategoria: 'filhote', idade: '4 meses', genero: 'Fêmea', imagem: '/pet-17-yoda.jpg', preco: 950.00 },

    // --- EXÓTICOS E MINI FAZENDA ---
    { id: 18, nome: 'Bacon', tipo: 'Exótico', raca: 'Mini Porco', idadeCategoria: 'filhote', idade: '3 meses', genero: 'Macho', imagem: '/pet-18-bacon.jpg', preco: 2200.00 },
    { id: 19, nome: 'Billy', tipo: 'Exótico', raca: 'Furão (Ferret)', idadeCategoria: 'adulto', idade: '8 meses', genero: 'Macho', imagem: '/pet-19-billy.jpg', preco: 4500.00 },
    { id: 20, nome: 'Lola', tipo: 'Exótico', raca: 'Mini Cabra', idadeCategoria: 'filhote', idade: '5 meses', genero: 'Fêmea', imagem: '/pet-20-lola.jpg', preco: 1600.00 }
  ];

  filtroTipo = signal<string>('todos');
  filtroIdade = signal<string>('todos');
  filtroGenero = signal<string>('todos');

  petSelecionado = signal<Pet | null>(null);
  petExibido = computed(() => this.petsDestaque[this.indiceAtivo()]);

  petsFiltrados = computed(() => {
    return this.petsDestaque.filter((pet) => {
      const bateTipo = this.filtroTipo() === 'todos' || pet.tipo.toLowerCase() === this.filtroTipo().toLowerCase();
      const bateIdade = this.filtroIdade() === 'todos' || pet.idadeCategoria === this.filtroIdade();
      const bateGenero = this.filtroGenero() === 'todos' || pet.genero.toLowerCase() === this.filtroGenero().toLowerCase();
      return bateTipo && bateIdade && bateGenero;
    });
  });

  constructor(private router: Router) {}

  ngOnInit() {
    this.iniciarAutoplay();
    this.carregarDadosUsuario();
  }

  ngOnDestroy() {
    this.pararAutoplay();
  }

  carregarDadosUsuario() {
    const dadosSession = sessionStorage.getItem('usuarioLogado');
    const dadosLocal = localStorage.getItem('usuarioLogado');
    const usernameLogado = dadosSession || dadosLocal;

    if (!usernameLogado) {
      this.router.navigate(['/auth']); 
      return;
    }

    if (usernameLogado.toLowerCase() === 'admin') {
      this.usuarioLogado.set({
        username: 'Administrador FurEver',
        email: 'admin@furever.com',
        phone: '(11) 99999-9999',
        password: '*****'
      });
      return;
    }

    const todosUsuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioEncontrado = todosUsuarios.find((u: any) => u.username === usernameLogado);

    if (usuarioEncontrado) {
      this.usuarioLogado.set({ ...usuarioEncontrado });
    }
  }

  atualizarAba(aba: 'pets' | 'perfil') {
    this.abaAtiva.set(aba);
    if (aba === 'perfil') {
      this.pararAutoplay();
    } else {
      this.iniciarAutoplay();
    }
  }

  salvarPerfil(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const novoNome = (form.elements.namedItem('perfilNome') as HTMLInputElement).value;
    const novoEmail = (form.elements.namedItem('perfilEmail') as HTMLInputElement).value;
    const novoTelefone = (form.elements.namedItem('perfilTelefone') as HTMLInputElement).value;

    const dadosSession = sessionStorage.getItem('usuarioLogado');
    const dadosLocal = localStorage.getItem('usuarioLogado');
    const usernameOriginal = dadosSession || dadosLocal;

    if (usernameOriginal && usernameOriginal.toLowerCase() === 'admin') {
      this.usuarioLogado.set({
        username: novoNome,
        email: novoEmail,
        phone: novoTelefone,
        password: '*****'
      });
      this.mensagemSucessoPerfil.set('Perfil do Admin atualizado! ✨');
      setTimeout(() => this.mensagemSucessoPerfil.set(''), 4000);
      return;
    }

    const todosUsuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');

    const listaAtualizada = todosUsuarios.map((u: any) => {
      if (u.username === usernameOriginal) {
        return { ...u, username: novoNome, email: novoEmail, phone: novoTelefone };
      }
      return u;
    });

    localStorage.setItem('usuarios', JSON.stringify(listaAtualizada));

    if (sessionStorage.getItem('usuarioLogado')) {
      sessionStorage.setItem('usuarioLogado', novoNome);
    }
    if (localStorage.getItem('localStorage')) {
      localStorage.setItem('usuarioLogado', novoNome);
    }

    this.usuarioLogado.set({
      username: novoNome,
      email: novoEmail,
      phone: novoTelefone,
      password: this.usuarioLogado().password
    });

    this.mensagemSucessoPerfil.set('Perfil atualizado com sucesso! ✨');
    setTimeout(() => this.mensagemSucessoPerfil.set(''), 4000);
  }

  solicitarCompra(petNome: string) {
    const usuario = this.usuarioLogado();
    if (usuario) {
      this.mensagemAdocao.set(
        `Perfeito, ${usuario.username}! O FurEver já recebeu seu pedido de interesse pelo(a) ${petNome}. Nossa equipe entrará em contato em breve pelo WhatsApp (${usuario.phone}) para agendarmos sua visita à loja, onde faremos o acerto final e a retirada do seu novo amigo! 🐾`
      );
    }
  }

  iniciarAutoplay() {
    this.pararAutoplay();
    this.intervaloId = setInterval(() => {
      this.proximo();
    }, 5000);
  }

  pararAutoplay() {
    if (this.intervaloId) {
      clearInterval(this.intervaloId);
      this.intervaloId = null;
    }
  }

  proximo() {
    const proximoIndice = (this.indiceAtivo() + 1) % this.petsDestaque.length;
    this.indiceAtivo.set(proximoIndice);
  }

  anterior() {
    const indiceAnterior = (this.indiceAtivo() - 1 + this.petsDestaque.length) % this.petsDestaque.length;
    this.indiceAtivo.set(indiceAnterior);
  }

  mudarSlideManualmente(direcao: number) {
    this.pararAutoplay();
    if (direcao === 1) {
      this.proximo();
    } else if (direcao === -1) {
      this.anterior();
    }
    this.iniciarAutoplay();
  }

  irParaSlide(index: number) {
    this.pararAutoplay();
    this.indiceAtivo.set(index);
    this.iniciarAutoplay();
  }

  filtrarTipo(event: Event) {
    const valor = (event.target as HTMLSelectElement).value;
    this.filtroTipo.set(valor);
  }

  filtrarIdade(event: Event) {
    const valor = (event.target as HTMLSelectElement).value;
    this.filtroIdade.set(valor);
  }

  filtrarGenero(event: Event) {
    const valor = (event.target as HTMLSelectElement).value;
    this.filtroGenero.set(valor);
  }

  abrirModal(pet: Pet) {
    this.mensagemAdocao.set(''); 
    this.petSelecionado.set(pet);
  }

  fecharModal() {
    this.petSelecionado.set(null);
    this.mensagemAdocao.set('');
  }

  sair() {
    this.pararAutoplay();
    localStorage.removeItem('usuarioLogado');
    sessionStorage.removeItem('usuarioLogado');
    this.router.navigate(['/']);
  }
}