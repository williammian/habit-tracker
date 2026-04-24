# PRD - Aplicativo de Acompanhamento de Hábitos

## 1. Visão Geral do Produto

Um aplicativo web minimalista que ajuda usuários a construir e manter hábitos diários através do acompanhamento de sequências (streaks). O usuário cria hábitos personalizados, marca sua conclusão diária e visualiza sua consistência ao longo do tempo.

## 2. Principais Funcionalidades

- **Criar hábito**: O usuário define um nome para o hábito (ex: "Exercitar-se", "Ler 30 min")
- **Listar hábitos**: Exibir todos os hábitos ativos do usuário em uma lista
- **Completar hábito**: Marcar hábito como feito no dia atual
- **Visualizar streak**: Mostrar número de dias consecutivos de completion
- **Histórico**: Ver calendário simples de dias completados (últimos 30 dias)

## 3. Fluxo Básico do Usuário

1. Usuário acessa o app e vê lista de hábitos
2. Clica em "Novo Hábito" e define nome
3. No dia seguinte (ou no mesmo), acessa e clica no hábito para marcar como feito
4. Visualiza seu streak atual e histórico recente

## 4. Modelo de Dados

### User
```
{
  _id: ObjectId,
  email: String,
  createdAt: Date
}
```

### Habit
```
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  createdAt: Date,
  isActive: Boolean
}
```

### HabitCompletion
```
{
  _id: ObjectId,
  habitId: ObjectId,
  date: Date (apenas data, sem hora),
  createdAt: Date
}
```

## 5. Stack Técnica

- **Frontend**: Next.js (App Router)
- **Backend**: API Routes do Next.js
- **Database**: MongoDB
- **ORM**: Mongoose
- **Autenticação**: NextAuth.js (credenciais simples ou OAuth)
- **Estilização**: CSS Modules ou Tailwind CSS

## 6. Funcionalidades Futuras (fora do escopo inicial)

- Notificações/reminders
- Metas e recompensas
- Estatísticas avançadas
- Compartilhamento de hábitos
- App mobile nativo