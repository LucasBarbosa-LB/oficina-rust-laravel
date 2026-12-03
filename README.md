<div align="center">

# 🔧 Oficina — Gestão de Oficina Mecânica

**Sistema full-stack de gestão para oficinas mecânicas**, construído com **Laravel for Rust**, **Inertia.js v3**, **React 19**, **TypeScript** e **Tailwind CSS v4**.

![Rust](https://img.shields.io/badge/Rust-2024-orange?logo=rust)
![Laravel for Rust](https://img.shields.io/badge/Laravel_for_Rust-0.1-FF2D20?logo=laravel)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)

</div>

---

## ✨ Funcionalidades

- **📊 Dashboard Operacional**: visão geral com contagem de ordens abertas, em andamento e concluídas, faturamento total, total de clientes/veículos e lista das ordens recentes.
- **📋 Ordens de Serviço (`OS-XXXX`)**:
  - Abertura, acompanhamento, diagnóstico e atualização de status (`open`, `diagnosing`, `waiting_parts`, `in_progress`, `completed`, `cancelled`).
  - Filtros por status e por mecânico responsável.
  - Adição e remoção de itens (peças e serviços) com cálculo automático de subtotais e valor total da OS.
- **👥 Clientes & 🚗 Veículos**: cadastro completo de clientes (nome, telefone, e-mail, documento) e veículos vinculados (placa única, marca, modelo, ano e cor).
- **🛠️ Mecânicos**: gerenciamento de mecânicos e especialidades com atribuição direta às ordens de serviço.
- **🔐 Autenticação & Autorização**: login/registro por sessão e políticas de acesso (`admin` e `mechanic`), garantindo que mecânicos só alterem ordens atribuídas a eles.

---

## 🧱 Stack Tecnológica

| Camada | Tecnologias |
| :--- | :--- |
| **Backend** | Rust (Edition 2024), `laravel-rust`, Tokio, Serde, Tracing |
| **Banco de Dados** | PostgreSQL (migrations tipadas, models, factories e policies) |
| **Frontend** | React 19, TypeScript, Inertia.js v3, Tailwind CSS v4 |
| **Build & Dev** | Vite+ (`vp`), `nodemon`, `concurrently` |
| **Infraestrutura** | Docker & Docker Compose |

---

## 📁 Estrutura do Projeto

```text
.
├── database/
│   ├── migrations/          # Migrations SQL/Rust (users, cache, jobs, workshop)
│   └── seeders/             # Seeders do banco de dados
├── docker/app/              # Dockerfile e entrypoint da aplicação
├── resources/js/
│   ├── layouts/             # Layout principal (AppLayout)
│   ├── pages/               # Páginas Inertia (Dashboard, Auth, Customers, Vehicles, Mechanics, ServiceOrders)
│   └── types/               # Definições TypeScript
├── src/
│   ├── app.rs               # Configuração da aplicação, auth, rotas e middlewares
│   ├── config/              # Configurações (CORS, database, services)
│   ├── http/
│   │   ├── handlers/        # Controllers resource-oriented
│   │   └── middleware/      # Middlewares (Inertia, etc.)
│   ├── models/              # Models, relacionamentos, factories e policies
│   └── routes/              # Rotas web, api e channels
├── tests/                   # Testes de integração HTTP (#[laravel::test])
├── compose.yaml             # Orquestração Docker
├── Cargo.toml               # Dependências Rust
└── package.json             # Dependências e scripts Frontend
```

---

## 🚀 Como Executar

### Pré-requisitos

- **Rust** (`rust-version = 1.99` / edition 2024)
- **Node.js** (`^22.18.0`, `^24.11.0` ou `>=26.0.0`)
- **PostgreSQL** (e opcionalmente Redis)
- **Docker & Docker Compose** *(opcional, para rodar em container)*

### 1. Configuração Local

```bash
# Copie o arquivo de ambiente e configure o banco de dados
cp .env.example .env

# Instale as dependências frontend
npm install

# Execute as migrations
cargo run -- migrate
# ou com a CLI do Laravel for Rust:
laravel migrate
```

### 2. Ambiente de Desenvolvimento

Inicia simultaneamente o servidor Rust, o worker de filas e o servidor de desenvolvimento Vite:

```bash
npm run dev
```

A aplicação ficará disponível em:
- **App / Backend**: `http://localhost:8000`
- **Vite Dev Server**: `http://localhost:5173`

### 3. Executando com Docker

```bash
docker compose up --build
```

---

## 🧪 Testes & Qualidade de Código

```bash
# Rodar toda a suíte de testes Rust
cargo test

# Rodar testes específicos (ex: ordens de serviço)
cargo test service_orders

# Lint e formatação Rust
cargo clippy --all-targets
cargo fmt

# Typecheck, lint e build do frontend
npm run types:check
npm run check
npm run build
```

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja [LICENSE.md](LICENSE.md) para mais detalhes.
