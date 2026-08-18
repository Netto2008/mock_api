# Arquitetura do Aplicativo Mobile

## 1. Features escolhidas

A arquitetura inicial do projeto foi organizada com foco no usuário do Sistema de Gestão de Treinamentos.

As features iniciais propostas são:

- Auth: autenticação do usuário, login e sessão.
- Dashboard: visão geral com indicadores e acesso rápido ao sistema.
- Treinamentos: listagem, filtro, detalhe e acompanhamento dos treinamentos.
- Certificados: consulta e visualização de certificados emitidos.
- Perfil: informações do usuário autenticado, dados pessoais e configurações.

A decisão de evitar uma feature para cada endpoint da API foi proposital. A API expõe recursos de infraestrutura/entidades, mas nem todos precisam virar uma área de aplicação separada. O aplicativo deve priorizar fluxos e experiências do usuário.

## 2. Estrutura de pastas

A organização base do projeto será:

```text
src/
├── app/
│   ├── navigation/
│   └── providers/
├── core/
│   ├── api/
│   ├── storage/
│   ├── config/
│   └── errors/
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── types/
└── features/
    ├── auth/
    ├── dashboard/
    ├── treinamentos/
    ├── certificados/
    └── perfil/
```

### src/app

Centro da composição do aplicativo. Aqui o projeto montará a navegação e os providers globais, por exemplo:

- configuração de rotas e stack navigation;
- provider de autenticação;
- provider de tema e contexto global.

### src/core

Infraestrutura compartilhada.

- api: cliente HTTP com axios/fetch e endpoints dedicados;
- storage: persistência do token e dados locais;
- config: variáveis do ambiente e URL base;
- errors: tratamento centralizado de erro.

### src/shared

Elementos reutilizáveis verdadeiramente compartilhados, mas ainda sem regras de negócio específicas. O conteúdo entrará apenas quando houver necessidade real de reutilização.

### src/features

Contém as funcionalidades de negócio e experiências do usuário. Cada feature poderá ter sua própria organização interna, por exemplo:

```text
features/treinamentos/
├── components/
├── hooks/
├── screens/
├── services/
└── types/
```

## 3. Navegação inicial

O fluxo inicial proposto é:

```text
Login
  ↓
Dashboard
  ├── Treinamentos
  │    └── Lista → Detalhes
  ├── Certificados
  └── Perfil
```

A navegação deve permitir acesso ao Dashboard após autenticação. A partir dali, o usuário pode avançar para treinamentos, certificados e perfil.

## 4. Comunicação com a API

A regra de comunicação adotada será:

```text
Screen → Hook → Service → API
```

Exemplo:

```text
TreinamentosScreen
   ↓
useTreinamentos()
   ↓
treinamentosService.listar()
   ↓
api.get('/api/treinamentos')
```

A tela não deve acoplar diretamente a infraestrutura HTTP. Essa separação guarda a interface independente da forma como o dado é obtido e facilita troca da API mock para uma API real no futuro.

## 5. Endpoints principais do mapa inicial

| Feature | Tela inicial | Endpoint principal |
| --- | --- | --- |
| Auth | Login | POST /api/login |
| Dashboard | Dashboard | GET /api/dashboard |
| Treinamentos | Lista e detalhe | GET /api/treinamentos, GET /api/treinamentos/{id}/completo |
| Certificados | Lista e detalhe | GET /api/certificados, GET /api/certificados/{id}/completo |
| Perfil | Perfil do usuário | GET /api/me |

## 6. Decisões arquiteturais

1. Feature-first: o app é organizado por área do negócio e não por recursos de API.
2. Separação de camadas: interface, lógica de uso e infraestrutura estão isoladas.
3. API isolada no core: as chamadas HTTP ficam num cliente dedicado e centralizado.
4. Persistência do token em storage: o token de autenticação não fica espalhado em telas.
5. Navegação inicial com dashboard: o dashboard funciona como ponto de entrada após o login.
6. Reuso consciente: componentes e utilitários entram em shared apenas quando houver real necessidade.

---

## ATIVIDADE 04 — Quem é responsável pelo quê?

Considerando o fluxo:
```
Usuário abre a tela de treinamentos
        ↓
Aplicativo precisa buscar os dados
        ↓
API retorna os treinamentos
        ↓
Aplicativo apresenta os dados
```

### Respostas:

**A) Quem deve apresentar a interface?**

**Resposta:** `features/treinamentos/screens/TreinamentosScreen.tsx`

**Por quê:** A tela é responsável apenas por renderizar a interface. Não deve conter lógica de negócio ou chamadas HTTP. Recebe dados via props ou hook customizado e apenas exibe.

---

**B) Quem deve controlar a interação da tela?**

**Resposta:** `features/treinamentos/hooks/useTreinamentos.ts`

**Por quê:** O hook encapsula toda a lógica de estado, efeitos colaterais e interações específicas da funcionalidade. A tela consome este hook mas não conhece detalhes da implementação.

---

**C) Quem deve realizar a chamada para a API?**

**Resposta:** `features/treinamentos/services/treinamentosService.ts`

**Por quê:** O service encapsula a lógica de negócio e requisições. Se o endpoint mudar, apenas este arquivo precisa ser modificado. A tela e o hook não sabem como os dados são obtidos.

---

**D) Quem deve configurar o cliente HTTP?**

**Resposta:** `core/api/client.ts`

**Por quê:** É infraestrutura compartilhada. Centraliza configuração de headers, autenticação, URL base e interceptadores. Mudanças na URL da API ou no padrão de requisições afetam apenas este arquivo.

---

**E) Quem deve armazenar o token de autenticação?**

**Resposta:** `core/storage/index.ts`

**Por quê:** O token é um recurso crítico de infraestrutura. Deve estar isolado em um serviço centralizado de storage. O cliente HTTP o recupera do storage, mas a tela não interage diretamente com isso.

---

## ATIVIDADE 05 — Pensando na mudança da API

**Pergunta:** Se a URL da API mudar, quantos arquivos do aplicativo deveriam precisar ser modificados?

**Resposta:** Apenas **1 arquivo** deve ser modificado: `core/config/index.ts`

```typescript
// core/config/index.ts
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000', // ← Apenas aqui muda
  TIMEOUT: 10000,
};
```

**Justificativa:**

- O cliente HTTP (`core/api/client.ts`) lê a URL base do config
- Todas as requisições usam o cliente centralizado
- Os services não conhecem detalhes de HTTP
- As telas não fazem requisições diretas

**Resultado:** Uma mudança de Mock API para API Real é apenas uma alteração de configuração, sem afetar telas, hooks ou services.

---

## ATIVIDADE 06 — Planejando a navegação

O fluxo inicial do aplicativo segue este modelo:

```
┌─────────────────────────────────────────────────┐
│            Inicializar Aplicativo               │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Verificar Token    │
        │ de Autenticação    │
        └────────┬───────────┘
                 │
         ┌───────┴──────────┐
         │                  │
        SIM                NÃO
         │                  │
         │                  ▼
         │            ┌──────────────┐
         │            │ Login Screen │
         │            └───────┬──────┘
         │                    │
         │           ┌────────┴─────────┐
         │           │ Login Realizado  │
         │           │ Token Obtido     │
         │           └───────┬──────────┘
         │                   │
         └───────┬───────────┘
                 │
                 ▼
         ┌─────────────────────────┐
         │  Dashboard (Home Stack) │
         └──────────┬──────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
    ┌────────┐ ┌──────────┐ ┌───────┐
    │Training│ │Certifics │ │Profile│
    │Stack   │ │Stack     │ │Stack  │
    └────────┘ └──────────┘ └───────┘
        │           │           │
        ▼           ▼           ▼
     Lista    Lista (Filtrável) Dados
        │           │           Pessoais
        ▼           ▼
     Detalhes  Detalhes
```

### Estrutura de Navigation

```typescript
// RootNavigator (app/navigation/index.ts)
- AuthStack
  └── LoginScreen

- MainStack (Drawer Navigation)
  ├── Dashboard (Principal)
  ├── TrainingStack
  │   ├── TrainingListScreen
  │   └── TrainingDetailsScreen
  ├── CertificatesStack
  │   ├── CertificateListScreen
  │   └── CertificateDetailsScreen
  └── ProfileStack
      └── ProfileScreen
```

---

## ATIVIDADE 07 — Mapa da Aplicação

### Telas Iniciais

| Feature | Tela | Tipo |
|---------|------|------|
| Auth | Login | Entrada |
| Dashboard | Dashboard | Hub |
| Treinamentos | Lista | Listagem |
| Treinamentos | Detalhes | Detalhes |
| Certificados | Lista | Listagem |
| Certificados | Detalhes | Detalhes |
| Perfil | Dados Pessoais | Informação |

### Navegação Completa

```
LOGIN
  │
  ├─ Email + Senha
  │
  └─ POST /api/login
      │
      ├─ Token armazenado
      │
      └─ Sucesso
          │
          ▼
      DASHBOARD (Home)
          │
          ├─ Treinamentos (Link)
          │   │
          │   ▼
          │ TREINAMENTOS - LISTA
          │   │
          │   ├─ GET /api/treinamentos
          │   │
          │   └─ Clique em um treinamento
          │       │
          │       ▼
          │   TREINAMENTOS - DETALHES
          │       │
          │       └─ GET /api/treinamentos/{id}/completo
          │           │
          │           ├─ Instrutores
          │           ├─ Participantes
          │           ├─ Evidências
          │           └─ Status de inscrição
          │
          ├─ Certificados (Link)
          │   │
          │   ▼
          │ CERTIFICADOS - LISTA
          │   │
          │   ├─ GET /api/certificados
          │   │
          │   └─ Clique em um certificado
          │       │
          │       ▼
          │   CERTIFICADOS - DETALHES
          │       │
          │       └─ GET /api/certificados/{id}
          │           │
          │           ├─ Número
          │           ├─ Datas
          │           ├─ Status
          │           └─ Treinamento associado
          │
          └─ Perfil (Link)
              │
              ▼
          PERFIL - DADOS PESSOAIS
              │
              └─ GET /api/me
                  │
                  ├─ Nome
                  ├─ Email
                  ├─ Matricula
                  ├─ Cargo
                  └─ Setor
```

### Endpoints por Feature

| Feature | Tela | Endpoint(s) |
|---------|------|-----------|
| **Auth** | Login | `POST /api/login` |
| | | `GET /api/me` (validação) |
| **Dashboard** | Dashboard | `GET /api/dashboard` |
| | | `GET /api/treinamentos` (próximos) |
| **Treinamentos** | Lista | `GET /api/treinamentos?status=pendente,em_andamento` |
| | | (com filtro por status) |
| | Detalhes | `GET /api/treinamentos/{id}/completo` |
| **Certificados** | Lista | `GET /api/certificados` |
| | Detalhes | `GET /api/certificados/{id}` |
| **Perfil** | Dados | `GET /api/me` |
| | | `GET /api/funcionarios/{id}` (opcional) |

### Fluxos de Dados

#### Fluxo 1: Listar Treinamentos
```
TreinamentosListScreen
       ↓
useTreinamentos() { isLoading, data, error, refetch }
       ↓
treinamentosService.listar()
       ↓
api.get('/api/treinamentos')
       ↓
client.request() com token
       ↓
http.get() com headers
```

#### Fluxo 2: Visualizar Detalhes
```
TreinamentosDetailsScreen (recebe id da rota)
       ↓
useTreinamentoCompleto(id) { isLoading, data, error }
       ↓
treinamentosService.obterCompleto(id)
       ↓
api.get(`/api/treinamentos/${id}/completo`)
       ↓
client.request() com token
       ↓
http.get() com headers
```

#### Fluxo 3: Login
```
LoginScreen
       ↓
useLogin() { handleLogin(email, senha) }
       ↓
authService.login(email, senha)
       ↓
api.post('/api/login', { email, senha })
       ↓
client.request() (sem token necessário)
       ↓
armazenar token em storage
       ↓
navegar para Dashboard
```

---

## 7. Observações finais

A estrutura escolhida atende ao objetivo da aula: organizar o projeto desde o início, e não perder controle conforme o sistema cresce.

**Qualidade arquitetural:**
- ✅ Separação clara de responsabilidades
- ✅ Mudança de API requer alteração em 1 arquivo
- ✅ Telas não conhecem HTTP
- ✅ Lógica concentrada em services
- ✅ Features independentes e coesas

**Próximos passos:**
1. Implementar navegação com React Navigation
2. Criar cliente HTTP com axios/fetch
3. Implementar armazenamento seguro com AsyncStorage
4. Desenvolver services para cada feature
5. Criar hooks customizados
6. Implementar telas uma a uma

**Pergunta Final:**

> "Se outra equipe receber nosso projeto daqui a seis meses, ela conseguirá entender onde está cada funcionalidade e descobrir rapidamente onde deve fazer uma alteração?"

**Resposta:** SIM. A estrutura proposta garante:
- Pastas bem nomeadas (`features/treinamentos`, `core/api`)
- Responsabilidades claras (services vs screens vs hooks)
- Documentação de fluxos (Screen → Hook → Service → API)
- Isolamento de mudanças (URL só em config)

Vocês estão começando o projeto da maneira correta.
