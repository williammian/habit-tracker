# Habit Tracker

Aplicativo web minimalista para acompanhamento de hábitos diários com foco em construir e manter sequências (streaks) consistentes.

## Funcionalidades Principais

- **Criar hábitos personalizados** - Defina nomes para seus hábitos (ex: "Exercitar-se", "Ler 30 min")
- **Lista de hábitos** - Visualize todos os hábitos ativos em uma interface limpa
- **Completar hábitos** - Marque seus hábitos como realizados no dia atual
- **Streaks** - Acompanhe sua sequência de dias consecutivos
- **Histórico** - Consulta um calendário simples com os últimos 30 dias de atividade

## Fluxo do Usuário

1. O usuário acessa o aplicativo e visualiza a lista de hábitos
2. Clica em "Novo Hábito" e define um nome para o hábito
3. No dia seguinte (ou no mesmo), acessa e clica no hábito para marcar como feito
4. Visualiza seu streak atual e histórico recente

## Tecnologias Utilizadas

| Camada | Tecnologia |
|--------|------------|
| Frontend | Next.js 16 (App Router), React 19 |
| Backend | API Routes do Next.js |
| Banco de Dados | MongoDB |
| ORM | Mongoose |
| Autenticação | NextAuth.js |
| Estilização | Tailwind CSS 4 |
| Linguagem | TypeScript |

## Pré-requisitos

- Node.js 18+ instalado
- Conta no MongoDB (local ou MongoDB Atlas)

## Como Rodar o Projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
MONGODB_URI=sua_url_do_mongodb
NEXTAUTH_SECRET=seu_secret_aqui
NEXTAUTH_URL=http://localhost:3000
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

### 4. Acessar o aplicativo

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria o build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o linter |

## Estrutura do Banco de Dados

### User
```json
{
  "_id": "ObjectId",
  "email": "string",
  "password": "string (hash)",
  "createdAt": "Date"
}
```

### Habit
```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "name": "string",
  "createdAt": "Date",
  "isActive": "boolean"
}
```

### HabitCompletion
```json
{
  "_id": "ObjectId",
  "habitId": "ObjectId",
  "date": "Date (apenas data)",
  "createdAt": "Date"
}
```

## Estrutura de Pastas

```
app/                    # Next.js App Router
├── api/               # API Routes
├── (auth)/            # Páginas de autenticação
├── habits/           # Páginas de hábitos
└── page.tsx          # Página inicial

components/            # Componentes React
lib/                   # Utilitários e conexão com BD
models/                # Modelos Mongoose
types/                 # Definições TypeScript
```

## Deploy

O aplicativo pode ser implantado no Vercel ou em qualquer provedor que suporte Next.js.

Para deploy no Vercel:
1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente no painel do Vercel
3. O deploy será iniciado automaticamente

## Funcionalidades Futuras

- Notificações e lembretes
- Metas e recompensas
- Estatísticas avançadas
- Compartilhamento de hábitos
- Aplicativo mobile nativo