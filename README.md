# 🐾 FurEver Petshop

Aplicação web para uma petshop fictícia chamada **FurEver**, onde é possível conhecer os pets disponíveis para adoção/compra, filtrar por tipo, idade e gênero, e gerenciar o perfil do usuário logado. Projeto desenvolvido em **Angular** (standalone components), utilizando `localStorage`/`sessionStorage` como camada de persistência simulada (sem backend).

## ✨ Funcionalidades

- **Landing page** institucional (`/`)
- **Login/Cadastro** com sessão persistida em `localStorage` (lembrar-me) ou `sessionStorage`
- **Dashboard** protegido por autenticação (`/dashboard`), com:
  - Carrossel de pets em destaque com autoplay (5s) e navegação manual
  - Listagem de pets com **filtros por tipo, faixa etária (filhote/adulto) e gênero**
  - Modal de detalhes do pet com **solicitação de interesse em adoção/compra**, simulando contato via WhatsApp
  - Aba de **perfil do usuário**, com edição de nome, e-mail e telefone
  - Usuário especial `admin`, com dados fixos de administrador
- **Guarda de rotas** (`authGuard`): impede acesso ao dashboard sem login e redireciona usuários já logados para longe da tela de login
- **Categorização automática de idade**: cada pet tem sua faixa etária (`filhote`/`adulto`) calculada automaticamente a partir da idade real e da espécie/raça, evitando inconsistências manuais nos filtros

## 🛠️ Tecnologias

- [Angular](https://angular.dev/) (standalone components, `signal`/`computed`)
- TypeScript
- CSS puro

## 📁 Estrutura do projeto

```
src/
├── index.html
├── main.ts
├── styles.css
└── app/
    ├── app.ts                  # Componente raiz (Header + RouterOutlet + Footer)
    ├── app.html
    ├── app.css
    ├── app.config.ts           # Configuração da aplicação (providers, router)
    ├── app.routes.ts           # Definição das rotas
    ├── app.spec.ts
    ├── auth/
    │   └── auth.guard.ts       # Proteção de rotas autenticadas
    ├── components/
    │   ├── header/
    │   └── footer/
    └── pages/
        ├── landing/
        ├── login/
        └── dashboard/
            └── dashboard.ts     # Lógica principal: pets, filtros, perfil, carrossel
```

## 🚏 Rotas

| Caminho       | Componente  | Protegida por `authGuard`                          |
|---------------|-------------|----------------------------------------------------|
| `/`           | `Landing`   | Não                                                |
| `/login`      | `Login`     | Sim — bloqueia acesso se já estiver logado         |
| `/dashboard`  | `Dashboard` | Sim — exige login                                  |
| `**`          | redireciona para `/` | —                                         |

## 🔐 Autenticação (mock)

Não há backend: a autenticação é simulada via `localStorage`/`sessionStorage`, salvando o `username` do usuário logado. A lista de usuários cadastrados fica em `localStorage` sob a chave `usuarios`. O login com o usuário `admin` carrega um perfil fixo de administrador.

> ⚠️ Esta abordagem é apenas para fins de demonstração/protótipo. Não deve ser usada em produção, pois não há criptografia de senha nem validação server-side.

## 🐶 Categorização de idade dos pets

Cada pet possui um campo `idade` (ex: `"6 meses"`, `"2 anos"`) e sua categoria (`filhote` ou `adulto`) é **calculada automaticamente**, com base em limites de maturidade específicos por espécie/raça (cães por porte, gatos, coelhos, roedores, aves, répteis e exóticos), evitando que o dado fique desatualizado ou inconsistente com os filtros da tela.

## 🚀 Como rodar o projeto

Pré-requisitos: [Node.js](https://nodejs.org/) e [Angular CLI](https://angular.dev/tools/cli) instalados.

```bash
# instalar dependências
npm install

# rodar em modo desenvolvimento
ng serve

# rodar os testes
ng test
```

A aplicação ficará disponível em `http://localhost:4200`.

O site está hospedado pelo Vercel em https://fur-ever-sigma.vercel.app/

## 📌 Observações

- Os dados dos pets (`petsDestaque`) estão mockados diretamente no componente `Dashboard` — não há integração com API externa.
- As imagens dos pets são referenciadas por caminho relativo (`/pet-1-thor.jpg`, etc.) e devem estar disponíveis na pasta pública do projeto.
