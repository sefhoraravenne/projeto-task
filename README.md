# Sistema de Gestão IT Lean - 5ª Edição

## 📋 Índice
- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Funcionalidades](#funcionalidades)
- [Pré-requisitos](#pré-requisitos)
- [Configuração do Backend](#configuração-do-backend)
- [Configuração do Frontend](#configuração-do-frontend)
- [Executando o Projeto](#executando-o-projeto)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Endpoints da API](#endpoints-da-api)
- [Rotas do Frontend](#rotas-do-frontend)

---

## 📖 Sobre o Projeto

Sistema de gestão completo desenvolvido com NestJS no backend e Angular no frontend. O projeto implementa um sistema CRUD para gerenciamento de usuários e tarefas, com sistema de autenticação JWT, upload de avatares e integração com API externa.

### Pontos Principais:

- **Autenticação JWT**: Sistema completo de login e registro com tokens
- **Gerenciamento de Usuários**: CRUD completo com perfil de usuário
- **Gerenciamento de Tarefas**: Sistema de to-do list com status de conclusão
- **Upload de Imagens**: Sistema de upload de avatar para usuários (máx 2MB)
- **Integração Externa**: Consumo de API externa (JSONPlaceholder)
- **Guards e Interceptors**: Proteção de rotas e padronização de respostas
- **Validação de Dados**: Validação automática com class-validator
- **Documentação Swagger**: API documentada e testável via Swagger UI
- **Banco de Dados PostgreSQL**: Com Prisma ORM para gerenciamento

---

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **NestJS** (v11.0.17) - Framework backend progressivo
- **Prisma** (v6.7.0) - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação com JSON Web Tokens
- **Bcrypt** - Hash de senhas
- **Passport** - Middleware de autenticação
- **Swagger** - Documentação da API
- **Multer** - Upload de arquivos
- **Axios** - Cliente HTTP para chamadas externas
- **TypeScript** - Superset JavaScript com tipagem

### Frontend
- **Angular** (v21.0.0) - Framework frontend
- **TypeScript** (v5.9) - Linguagem tipada
- **RxJS** - Programação reativa
- **Tailwind CSS** - Framework CSS utilitário
- **Angular Router** - Gerenciamento de rotas
- **Signals** - Sistema reativo do Angular

### Ferramentas de Desenvolvimento
- **ESLint** - Linter de código
- **Prettier** - Formatador de código
- **Jest** - Framework de testes
- **Docker** - Containerização (opcional)

---

## ✨ Funcionalidades

### Sistema de Autenticação
- Registro de novos usuários
- Login com email e senha
- Proteção de rotas com JWT
- Perfil de usuário autenticado

### Gerenciamento de Usuários
- Listagem de todos os usuários
- Visualização de detalhes do usuário
- Edição de dados do usuário
- Exclusão de usuários
- Upload de avatar (PNG, JPG, JPEG - máx 2MB)

### Gerenciamento de Tarefas
- Criação de novas tarefas
- Listagem de todas as tarefas
- Edição de tarefas existentes
- Marcação de conclusão de tarefas
- Exclusão de tarefas

### Recursos Adicionais
- Dashboard com frases motivacionais externas
- Sistema de modal reutilizável
- Interceptors para padronização de respostas
- Guards para proteção de rotas
- Upload de arquivos com validação

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior)
- **npm** (gerenciador de pacotes do Node.js)
- **PostgreSQL** (versão 12 ou superior)
- **Git** (para clonar o repositório)

---

## ⚙️ Configuração do Backend

### 1. Navegue até a pasta do backend

```bash
cd back
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Instale o Prisma (IMPORTANTE - Versão 5.19.1)

**SEMPRE use esses comandos para instalar o Prisma:**

```bash
# Instalar o Prisma CLI (Dependência de Desenvolvimento)
npm install prisma@5.19.1 --save-dev

# Instalar o Prisma Client (Dependência de Produção)
npm install @prisma/client@5.19.1
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na pasta `back` com o seguinte conteúdo:

```env
# Database
DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco"

# JWT
JWT_SECRET="sua_chave_secreta_jwt_aqui"

# Server
PORT=3000

# External API
EXTERNAL_URL="https://jsonplaceholder.typicode.com/todos"
```

**Exemplo de DATABASE_URL:**
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/task_db"
```

### 5. Configure o banco de dados PostgreSQL

Crie um banco de dados PostgreSQL:

```sql
CREATE DATABASE task_db;
```

### 6. Execute as migrations do Prisma

```bash
npx prisma migrate dev --name init
```

Este comando irá:
- Criar as tabelas no banco de dados
- Gerar o Prisma Client
- Aplicar todas as migrations

### 7. (Opcional) Visualize o banco de dados

```bash
npx prisma studio
```

Isso abrirá uma interface web para visualizar e editar os dados.

---

## 🎨 Configuração do Frontend

### 1. Navegue até a pasta do frontend

```bash
cd it-lean-sistema-de-gestao
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o arquivo de ambiente (se necessário)

O frontend está configurado para acessar o backend em `http://localhost:3000`.

Se você alterou a porta do backend, atualize os arquivos:
- `src/services/auth.service.ts`
- `src/services/data.service.ts`

Altere a linha:
```typescript
private apiBaseUrl = 'http://localhost:3000';
```

---

## 🚀 Executando o Projeto

### Executando o Backend

Na pasta `back`:

```bash
# Modo de desenvolvimento (com hot reload)
npm run start:dev

# Modo de produção
npm run start:prod

# Modo debug
npm run start:debug
```

O servidor estará rodando em `http://localhost:3000`

**Documentação Swagger:** Acesse `http://localhost:3000/docs`

### Executando o Frontend

Na pasta `it-lean-sistema-de-gestao`:

```bash
# Modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build de produção
npm run preview
```

O frontend estará rodando em `http://localhost:4200`

---

## 📁 Estrutura do Projeto

### Backend (back/)

```
back/
├── prisma/
│   ├── schema.prisma          # Schema do banco de dados
│   └── migrations/            # Histórico de migrations
├── src/
│   ├── _prisma-service/       # Serviço do Prisma
│   ├── auth/                  # Módulo de autenticação
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── jwt.strategy.ts   # Estratégia JWT
│   │   └── jwt-auth.guard.ts # Guard de autenticação
│   ├── users/                 # Módulo de usuários
│   │   ├── dto/
│   │   ├── users.controller.ts
│   │   └── users.service.ts
│   ├── task/                  # Módulo de tarefas
│   │   ├── dto/
│   │   ├── task.controller.ts
│   │   └── task.service.ts
│   ├── upload/                # Módulo de upload
│   │   ├── upload.controller.ts
│   │   └── upload.module.ts
│   ├── external/              # Módulo de API externa
│   │   ├── external.controller.ts
│   │   └── external.service.ts
│   ├── commom/                # Recursos compartilhados
│   │   └── interceptors/
│   │       └── wrap-response.interceptor.ts
│   ├── config/                # Configurações
│   │   └── database.config.ts
│   ├── app.module.ts          # Módulo principal
│   └── main.ts                # Ponto de entrada
├── uploads/                   # Arquivos de upload
├── package.json
└── tsconfig.json
```

### Frontend (it-lean-sistema-de-gestao/)

```
it-lean-sistema-de-gestao/
├── src/
│   ├── components/
│   │   ├── login/             # Componente de login
│   │   ├── register/          # Componente de registro
│   │   ├── crud/              # Componente CRUD genérico
│   │   ├── crud-form/         # Formulário CRUD
│   │   ├── profile/           # Perfil do usuário
│   │   ├── upload/            # Upload de avatar
│   │   ├── modal/             # Modal reutilizável
│   │   └── not-found/         # Página 404
│   ├── services/
│   │   ├── auth.service.ts    # Serviço de autenticação
│   │   ├── data.service.ts    # Serviço de dados
│   │   └── modal.service.ts   # Serviço de modal
│   ├── guards/
│   │   └── auth.guard.ts      # Guard de autenticação
│   ├── app.component.ts       # Componente raiz
│   └── app.routes.ts          # Configuração de rotas
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🔌 Endpoints da API

### Autenticação

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| POST | `/auth/register` | Registrar novo usuário | Não |
| POST | `/auth/login` | Fazer login | Não |
| GET | `/auth/profile` | Obter perfil do usuário autenticado | Sim |

### Usuários

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| GET | `/users` | Listar todos os usuários | Não |
| GET | `/users/:id` | Obter usuário por ID | Não |
| PUT | `/users/:id` | Atualizar usuário | Sim |
| DELETE | `/users/:id` | Deletar usuário | Sim |
| GET | `/users/:id/profile/:fraseID` | Obter perfil com frase externa | Sim |

### Tarefas

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| GET | `/task` | Listar todas as tarefas | Não |
| GET | `/task/:id` | Obter tarefa por ID | Não |
| POST | `/task` | Criar nova tarefa | Sim |
| PATCH | `/task/:id` | Atualizar tarefa | Sim |
| DELETE | `/task/:id` | Deletar tarefa | Sim |

### Upload

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| POST | `/upload/:id/avatar` | Upload de avatar do usuário | Sim |

### API Externa

| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| GET | `/external/:id` | Obter dado da API externa | Não |

---

## 🛣️ Rotas do Frontend

| Rota | Componente | Proteção | Descrição |
|------|-----------|----------|-----------|
| `/login` | LoginComponent | Não | Página de login |
| `/register` | RegisterComponent | Não | Página de registro |
| `/users` | CrudComponent | Sim | Listagem de usuários |
| `/users/editar/:id` | CrudFormComponent | Sim | Editar usuário |
| `/tasks` | CrudComponent | Sim | Listagem de tarefas |
| `/tasks/novo` | CrudFormComponent | Sim | Criar nova tarefa |
| `/tasks/editar/:id` | CrudFormComponent | Sim | Editar tarefa |
| `/profile` | ProfileComponent | Sim | Perfil do usuário |
| `/upload` | UploadComponent | Sim | Upload de avatar |
| `/**` | NotFoundComponent | Não | Página 404 |

---

## 📝 Modelos de Dados

### User (Usuário)

```typescript
{
  id: number;
  name: string;
  email: string;
  password: string; // Hash bcrypt
  avatarUrl?: string;
  createdAt: Date;
}
```

### Task (Tarefa)

```typescript
{
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}
```

---

## 🔐 Autenticação

O sistema utiliza **JWT (JSON Web Tokens)** para autenticação:

1. O usuário faz login com email e senha
2. O backend valida as credenciais
3. Se válidas, retorna um token JWT
4. O frontend armazena o token no localStorage
5. Todas as requisições protegidas incluem o token no header Authorization
6. O backend valida o token em cada requisição protegida

**Formato do token no header:**
```
Authorization: Bearer <token>
```

---

## 🎯 Scripts Úteis

### Backend

```bash
# Desenvolvimento
npm run start:dev

# Build
npm run build

# Produção
npm run start:prod

# Testes
npm run test

# Migrations
npm run migration

# Prisma Studio
npx prisma studio

# Formatar código
npm run format

# Lint
npm run lint
```

### Frontend

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview
npm run preview
```

---

## 🐛 Troubleshooting

### Erro de conexão com o banco de dados

- Verifique se o PostgreSQL está rodando
- Confirme as credenciais no arquivo `.env`
- Teste a conexão usando `npx prisma db pull`

### Erro de CORS

- Verifique se o backend está configurado corretamente no arquivo `main.ts`
- Confirme se a URL do frontend está na lista de origens permitidas

### Prisma não gera o client

```bash
npx prisma generate
```

### Erro de autenticação

- Verifique se o JWT_SECRET está configurado no `.env`
- Limpe o localStorage do navegador
- Faça login novamente

### Upload não funciona

- Verifique se a pasta `uploads/` existe
- Confirme as permissões de escrita na pasta
- Verifique o tamanho do arquivo (máx 2MB)

---

## 📚 Recursos Adicionais

- [Documentação do NestJS](https://docs.nestjs.com)
- [Documentação do Angular](https://angular.dev)
- [Documentação do Prisma](https://www.prisma.io/docs)
- [Documentação do JWT](https://jwt.io)
- [Documentação do PostgreSQL](https://www.postgresql.org/docs)

---

## 👥 Desenvolvido por

IT Lean - 5ª Edição

---

## 📄 Licença

Este projeto está sob a licença UNLICENSED (uso privado).

---

## 🤝 Contribuindo

Este é um projeto educacional. Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## ⚠️ Notas Importantes

1. **Sempre use Prisma 5.19.1** conforme especificado
2. Mantenha as senhas em hash (nunca armazene senhas em texto plano)
3. Use variáveis de ambiente para dados sensíveis
4. Mantenha o JWT_SECRET seguro e complexo
5. Faça backup regular do banco de dados
6. Valide todos os inputs do usuário
7. Use HTTPS em produção
8. Mantenha as dependências atualizadas

---

**Última atualização:** Janeiro 2026

