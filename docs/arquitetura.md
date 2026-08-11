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

## 7. Observações finais

A estrutura escolhida atende ao objetivo da aula: organizar o projeto desde o início, e não perder controle conforme o sistema cresce. O professor ou a próxima equipe deve conseguir identificar facilmente onde cada funcionalidade está localizada.
