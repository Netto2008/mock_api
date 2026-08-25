# Memory — Sistema de Gestão de Treinamentos

## Estado do Projeto

- **Fase:** Scaffold / Estruturação inicial
- **Mock API:** Completa e funcional (`server.js` + `db.json`)
- **App Mobile:** Stubs e placeholders definidos, implementação pendente
- **Arquitetura:** Feature-first com camadas app/core/shared/features

## Decisões de Arquitetura

- Comunicação obligatoria: Screen → Hook → Service → API
- Nunca chamar HTTP diretamente nas telas
- Core centraliza: cliente HTTP, storage, config, erros
- Shared apenas para componentes/hooks/utilitários reutilizáveis entre features
- Cada feature tem: screens, hooks, services, types, components próprios

## Features Implementadas (estrutura)

- auth: LoginScreen, authService, POST /api/login, GET /api/me
- dashboard: DashboardScreen, GET /api/dashboard
- treinamentos: List + Detail screens, GET /api/treinamentos
- certificados: List + Detail screens, GET /api/certificados
- perfil: PerfilScreen, GET /api/me

## Navegação

```
Login → Dashboard → Treinamentos (Lista → Detalhes)
                   → Certificados
                   → Perfil
```

## API Mock (porta 3000)

- POST /api/login (email + senha)
- GET /api/me (Authorization: Bearer token-fake)
- GET /api/dashboard
- GET /api/treinamentos, GET /api/treinamentos/:id/completo
- GET /api/certificados, GET /api/certificados/:id/completo
- CRUD completo para 15 recursos via json-server
- Headers opcionais: x-permissoes, x-force-error, x-timeout

## Convencoes do Projeto

- Linguagem: TypeScript com strict mode
- Aliases: @app/*, @core/*, @shared/*, @features/*
- UI: React Native Paper
- State: Zustand
- Navegação: React Navigation (stack, tabs, drawer)
- HTTP: Axios
- Estilização: NativeWind + TailwindCSS

## Pendencias

- [ ] ImplementarApiClient com chamadas reais
- [ ] Implementar StorageService com AsyncStorage
- [ ] Configurar navegação real no App.tsx
- [ ] Implementar screens de cada feature
- [ ] Implementar hooks e services de cada feature
- [ ] Adicionar testes

## Referências

- `ai.md` — Contexto de arquitetura para IA
- `spec.md` — Especificação da feature de treinamentos
- `docs/arquitetura.md` — Documentação detalhada de arquitetura
- `docs/Aula_01—Arquitetura_do_APP_Mobile.md` — Plano de aula
- `docs/analise_api_e_features.md` — Análise da API e proposta de features
