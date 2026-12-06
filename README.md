# RU Conectado

Protótipo web (mobile-first) de uma carteira digital para o Restaurante Universitário: login, cartão com saldo e QR Code, cardápio de almoço e jantar e perfil do estudante.

O front-end usa dados simulados (mocks), então roda sem nenhum backend. A pasta `ru-sipac-api-main/` contém a API em Java que faz login no SIPAC e raspa saldo, perfil e histórico do cartão do RU (a mesma base do repositório [api-sipac-ufopa](https://github.com/cleo-dev/api-sipac-ufopa)).

## Funcionalidades

- Login com rotas protegidas (`AuthContext` + `ProtectedRoute`)
- Cartão do RU com saldo e QR Code
- Cardápio do dia (almoço / jantar)
- Perfil do usuário
- Navegação inferior estilo app

## Stack

React 18 + TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router. API auxiliar em Java 17 (Maven).

## Como rodar

```bash
npm install
npm run dev
```

Usuários de teste (somente nos mocks, `src/mocks/server.ts`):

| Usuário | Senha |
|---|---|
| `admin` | `admin` |
| `aluno` | `aluno` |
| `professor` | `professor` |

## Estrutura

```text
src/
├── pages/          # Login, Cartão, Cardápio, Perfil
├── components/     # BottomNav, ProtectedRoute e componentes shadcn/ui
├── context/        # AuthContext
├── mocks/, data/   # dados simulados
└── services/, api/ # camada de acesso (mock / proxy da API Java)
ru-sipac-api-main/  # API Java de raspagem do SIPAC
```

## Status

Protótipo de interface. Projeto iniciado com o Lovable e ajustado manualmente.
