# Lista de Tarefas - Habit Tracker

## Fase 1: Configuração do Projeto

- [ ] Inicializar projeto Next.js com App Router
- [ ] Configurar TypeScript
- [ ] Configurar ESLint e Prettier
- [ ] Instalar dependências: mongoose, next-auth, bcryptjs
- [ ] Configurar variáveis de ambiente (.env.local)
- [ ] Criar estrutura de pastas (models, lib, app, components)

## Fase 2: Modelos de Dados

- [ ] Configurar conexão com MongoDB
- [ ] Criar modelo User com Mongoose
- [ ] Criar modelo Habit com Mongoose
- [ ] Criar modelo HabitCompletion com Mongoose
- [ ] Criar arquivos deindex dos models

## Fase 3: Autenticação

- [ ] Configurar NextAuth.js
- [ ] Criar API route para NextAuth
- [ ] Criar página de login
- [ ] Criar página de registro
- [ ] Implementar proteção de rotas (middleware)

## Fase 4: Backend - API

- [ ] Criar API: listar hábitos do usuário
- [ ] Criar API: criar novo hábito
- [ ] Criar API: atualizar hábito
- [ ] Criar API: deletar hábito
- [ ] Criar API: completar hábito no dia
- [ ] Criar API: remover completion do dia
- [ ] Criar API: buscar histórico de completions

## Fase 5: Frontend - Componentes Base

- [ ] Criar layout base (Header, Footer, Container)
- [ ] Criar componente deLoading Spinner
- [ ] Criar componente deAlerta/Mensagem
- [ ] Criar hooks customizados (useAuth, useHabits)

## Fase 6: Frontend - Páginas

- [ ] Criar página inicial (dashboard com lista de hábitos)
- [ ] Criar página de criar hábito (modal ou página)
- [ ] Criar página de detalhe do hábito (histórico + streak)
- [ ] Criar página de perfil/configurações

## Fase 7: Estilização e UI

- [ ] Aplicar design mobile-first
- [ ] Criar componentes visuais (cards, botões, inputs)
- [ ] Implementar sistema de cores e tipografia
- [ ] Criar calendário de histórico (últimos 30 dias)
- [ ] Animarções de feedback (completion, erros)

## Fase 8: Funcionalidades de Streak

- [ ] Calcular streak atual por hábito
- [ ] Exibir streak na lista de hábitos
- [ ] Exibir detalhes do streak na página de detalhe

## Fase 9: Testes e Refatoração

- [ ] Testar fluxo completo de usuário
- [ ] Testar tratamento de errores
- [ ] Melhorar performance (re-renders, loading states)
- [ ] Limpar código e remover logs de debug

## Fase 10: Deploy

- [ ] Configurar variáveis de ambiente para produção
- [ ] Fazer build de produção
- [ ] Testar build localmente
- [ ]Deploy (Vercel ou outro provider)