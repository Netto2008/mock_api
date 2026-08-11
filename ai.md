-# AI Project Context — Mobile Architecture

## Objetivo do projeto

Este repositório está sendo preparado para abrigar o aplicativo Mobile do Sistema de Gestão de Treinamentos usando React Native + Expo + TypeScript.

A arquitetura adotada aqui deve seguir os critérios estabelecidos na aula de arquitetura:

- o app deve ser estruturado por features;
- cada feature deve concentrar sua responsabilidade;
- a interface deve se comunicar com a camada de dados por meio da regra Screen → Hook → Service → API;
- os endpoints da API mock não devem ser chamados diretamente nas telas;
- a infraestrutura HTTP, storage e configuração devem ficar centralizados em core.

## Features iniciais

As features iniciais estão definidas como:

1. auth
2. dashboard
3. treinamentos
4. certificados
5. perfil

Essas features representam fluxos de experiência para o usuário final e não uma reprodução literal da estrutura de recursos da API.

## Camadas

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

## Regras para implementação

- Toda feature deve ter sua própria área de componentes, hooks, screens, services e tipos.
- Screens devem consumir hooks e não fazer chamadas HTTP diretamente.
- Services são responsáveis por encapsular os endpoints da API.
- Core é responsável por cliente HTTP, autenticação e armazenamento do token.
- Shared contém apenas elementos de uso real e compartilhado entre features.

## Fluxo principal de navegação

```text
Login
  ↓
Dashboard
  ├── Treinamentos
  │   └── Lista → Detalhes
  ├── Certificados
  └── Perfil
```

## API alvo

A API mock deve ser consultada por serviços, com endpoints como:

- POST /api/login
- GET /api/me
- GET /api/dashboard
- GET /api/treinamentos
- GET /api/treinamentos/{id}/completo
- GET /api/certificados
- GET /api/certificados/{id}/completo

## Referência de arquitetura

A documentação de arquitetura detalhada está no arquivo [docs/arquitetura.md](docs/arquitetura.md).
