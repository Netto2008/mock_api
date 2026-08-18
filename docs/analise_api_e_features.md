# Análise da Mock API e Proposta de Features
## Sistema de Gestão de Treinamentos - Aplicativo Mobile

---

## ATIVIDADE 01 — Analisando a API

### Autenticação

#### Pergunta: O que o usuário precisa fazer para entrar no aplicativo?

**Resposta:**
O usuário deve fazer login fornecendo `email` e `senha` através do endpoint:
```
POST /api/login
```

**Fluxo:**
1. Usuário insere email e senha na tela de login
2. Aplicativo envia requisição para `/api/login`
3. API retorna:
   - `token` (para autenticação em requisições futuras)
   - `refreshToken` (para renovação de sessão)
   - Dados básicos do `usuario`

#### Pergunta: Quais informações precisamos armazenar?

**Resposta:**
Informações essenciais a serem armazenadas localmente:

1. **Token de autenticação**: 
   - `token` (enviado no header `Authorization: Bearer <token>`)
   - `refreshToken` (para renovar sessão)

2. **Dados do usuário logado**:
   - `id` do usuário
   - `email`
   - `funcionarioId` (referência ao funcionário)
   - Status de ativo/inativo
   - Dados do funcionário associado (nome, matricula, cargo, setor)
   - Perfis/roles do usuário (para controle de acesso)

**Armazenamento local:**
- Token e refreshToken devem ser armazenados de forma segura em AsyncStorage
- Dados do usuário podem ser armazenados em AsyncStorage ou em estado global
- Recomenda-se validar o token ao inicializar o app

#### Pergunta: Qual endpoint será utilizado?

**Respostas:**
| Operação | Endpoint | Método |
|----------|----------|--------|
| Login | `/api/login` | POST |
| Obter usuário logado | `/api/me` | GET |
| Logout | *não existe na API* | - |

---

### Treinamentos

#### Pergunta: Como listar os treinamentos?

**Resposta:**
Através do endpoint:
```
GET /api/treinamentos
```

**Parâmetros disponíveis:**
- `status` (query): filtrar por status (pendente, em_andamento, concluido, cancelado)
- `_page` (query): número da página (paginação)
- `_limit` (query): quantidade de itens por página
- `_sort` (query): campo para ordenação
- `_order` (query): ordem (asc/desc)

**Dados retornados:**
```json
[
  {
    "id": 1,
    "titulo": "NR-35 - Trabalho em Altura",
    "descricao": "Treinamento obrigatório...",
    "cargaHoraria": 8,
    "status": "concluido",
    "dataInicio": "2026-03-10T08:00:00.000Z",
    "dataFim": "2026-03-10T17:00:00.000Z"
  }
]
```

#### Pergunta: Como visualizar um treinamento específico?

**Resposta:**
Existem dois endpoints:

1. **Treinamento simples:**
```
GET /api/treinamentos/{id}
```
Retorna apenas dados básicos do treinamento.

2. **Treinamento completo:**
```
GET /api/treinamentos/{id}/completo
```
Retorna o treinamento com informações relacionadas:
- `treinamento`: dados básicos
- `instrutores`: lista de instrutores vinculados
- `responsaveis`: usuários responsáveis
- `participantes`: funcionários inscritos (com status)
- `evidencias`: fotos/documentos do treinamento

**Recomendação:** Usar `/completo` para a tela de detalhes.

#### Pergunta: Quais informações relacionadas ao treinamento podem ser apresentadas?

**Resposta:**

| Informação | Origem | Uso |
|-----------|--------|-----|
| Título e descrição | Treinamento | Apresentar conteúdo |
| Carga horária | Treinamento | Mostrar duração |
| Status | Treinamento | Indicar estado (pendente, em andamento, concluído) |
| Data/hora | Treinamento | Agendar no calendário do usuário |
| Instrutores | Via `/completo` | Quem vai ministrar |
| Responsáveis | Via `/completo` | Quem gerencia |
| Participantes | Via `/completo` | Status de inscrição/aprovação |
| Certificado | Via `/api/certificados` | Comprovar conclusão |
| Evidências | Via `/completo` | Documentar realizção (fotos, assinaturas) |

---

### Certificados

#### Pergunta: Como o aplicativo poderá consultar certificados?

**Resposta:**
Através do endpoint:
```
GET /api/certificados
```

**Parâmetros:**
- Paginação: `_page`, `_limit`
- Ordenação: `_sort`, `_order`

**Filtros possíveis (baseado na estrutura de dados):**
- `status` (valido, expirado, cancelado)
- Data de emissão
- Data de validade

#### Pergunta: Quais informações podem ser apresentadas ao usuário?

**Resposta:**

| Campo | Descrição | Uso |
|-------|-----------|-----|
| `numero` | Número único do certificado | Identificação |
| `dataEmissao` | Quando o certificado foi emitido | Histórico |
| `dataValidade` | Até quando é válido | Alertar sobre vencimento |
| `status` | valido / expirado / cancelado | Indicação visual |
| Dados do treinamento | Qual treinamento gerou o certificado | Contexto |
| Dados do participante | Quem recebeu | Personalização |

**Fluxo sugerido:**
1. Listar certificados do usuário
2. Clicar em um certificado para visualizar detalhes
3. Opcionalmente, compartilhar ou fazer download (futura funcionalidade)

---

### Usuário (Perfil)

#### Pergunta: Como descobrir quem está logado?

**Resposta:**
Através do endpoint:
```
GET /api/me
```

**Requisição:**
```
GET /api/me
Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "usuario": {
    "id": 1,
    "email": "carlo.souza@empresa.com",
    "funcionarioId": 1,
    "ativo": true,
    "criadoEm": "2026-01-10T08:00:00.000Z"
  },
  "funcionario": {
    "id": 1,
    "nome": "Carlos Souza",
    "matricula": "F001",
    "cargo": "Analista de Qualidade",
    "setor": "Qualidade"
  },
  "perfis": [
    {
      "id": 1,
      "nome": "Administrador",
      "descricao": "Acesso total ao sistema"
    }
  ]
}
```

**Recomendação:** Executar essa requisição ao inicializar o app para confirmar autenticação.

#### Pergunta: Quais informações do usuário podem ser exibidas?

**Resposta:**

| Campo | Descrição | Onde exibir |
|-------|-----------|------------|
| Nome | Nome completo (do funcionário) | Menu, perfil |
| Email | Endereço de email | Perfil |
| Matricula | ID único na empresa | Perfil |
| Cargo | Posição do funcionário | Perfil, contexto |
| Setor | Área da empresa | Perfil |
| Perfis/Roles | Nível de acesso | Interno (controle) |

---

### Dashboard

#### Pergunta: Quais informações podem ser apresentadas inicialmente ao usuário?

**Resposta:**

O endpoint `/api/dashboard` retorna:
```json
{
  "quantidadeFuncionarios": 150,
  "quantidadeUsuarios": 45,
  "quantidadeTreinamentos": 12,
  "quantidadeInstrutores": 8,
  "quantidadeCertificados": 234
}
```

**Informações úteis para o usuário:**

Para **funcionário comum:**
- Treinamentos inscritos (status)
- Certificados válidos
- Próximos treinamentos agendados
- Progresso em treinamentos em andamento

Para **administrador/responsável:**
- Total de treinamentos ativos
- Total de participantes
- Certificados emitidos (este período)
- Estatísticas gerais

**Recomendação:** Criar dois tipos de dashboard:
1. **Dashboard do funcionário**: Foco em treinamentos pessoais
2. **Dashboard administrativo**: Estatísticas gerais

---

## ATIVIDADE 02 — Pensando em Features

### Análise Crítica da Estrutura da API

A API possui 18 recursos diferentes, mas **nem todos representam funcionalidades do usuário final**. 

**Recursos baseados em relacionamentos** (não são features):
- `treinamentoResponsaveis` → vínculo
- `treinamentoInstrutores` → vínculo
- `treinamentoParticipantes` → vínculo
- `perfilPermissoes` → vínculo
- `usuarioPerfis` → vínculo
- `assinaturas` → detalhe de participação

**Recursos administrativos/internos** (para futuro):
- `usuarios` → gerenciar usuários
- `perfis` → gerenciar roles
- `permissoes` → controle de acesso
- `auditorias` → histórico de sistema

**Recursos verdadeiramente relevantes para o usuário:**
- `autenticacao` → essencial
- `treinamentos` → core
- `certificados` → core
- `evidencias` → suporte a treinamentos
- `funcionarios` → suporte a perfil
- `instrutores` → informação do treinamento
- `dashboard` → visão geral

---

### Proposta de Features Iniciais

#### Feature 1: `auth`

**Responsabilidade:**
Gerenciar autenticação do usuário no aplicativo. Permite login, armazenamento seguro de credenciais e logout.

**Por que é uma feature?**
- Sem autenticação, nada funciona
- Envolve fluxo completo: login → armazenamento → logout
- Responsabilidade clara e bem definida

**Telas iniciais:**
- Login (email + senha)
- Splash screen (verificar se está logado)

**Dados utilizados:**
- Email, senha (da requisição)
- Token, refreshToken (armazenar localmente)
- Dados do usuário logado (cache)

**Endpoints:**
```
POST /api/login
GET /api/me
```

---

#### Feature 2: `treinamentos`

**Responsabilidade:**
Permitir que o usuário consulte, explore e visualize detalhes de treinamentos disponíveis.

**Por que é uma feature?**
- Funcionalidade core do aplicativo
- Múltiplas telas (lista, detalhes)
- Permite filtros e navegação

**Telas iniciais:**
- Lista de treinamentos (com filtro por status)
- Detalhes do treinamento (instrutores, participantes, evidências)

**Dados utilizados:**
- Título, descrição, carga horária
- Status, datas
- Informações de instrutores
- Participantes e suas inscrições
- Evidências

**Endpoints:**
```
GET /api/treinamentos
GET /api/treinamentos/{id}
GET /api/treinamentos/{id}/completo
```

---

#### Feature 3: `certificados`

**Responsabilidade:**
Permitir que o usuário visualize seus certificados de conclusão, verifique validade e acompanhe histórico.

**Por que é uma feature?**
- Valor claro para o usuário (comprovar treinamento)
- Funcionalidade bem delimitada
- Pode crescer (download, compartilhamento)

**Telas iniciais:**
- Lista de certificados (com status visual)
- Detalhes do certificado

**Dados utilizados:**
- Número do certificado
- Datas de emissão e validade
- Status
- Treinamento associado

**Endpoints:**
```
GET /api/certificados
GET /api/certificados/{id}
GET /api/treinamentos/{id}/completo (para contexto do certificado)
```

---

#### Feature 4: `perfil`

**Responsabilidade:**
Exibir informações do usuário logado, permitir visualizar dados pessoais e configurações básicas.

**Por que é uma feature?**
- Funcionalidade esperada em qualquer app
- Centraliza dados pessoais
- Prepara base para futuro (editar perfil, trocar senha)

**Telas iniciais:**
- Perfil do usuário (dados pessoais)
- Configurações básicas

**Dados utilizados:**
- Nome, email, matricula
- Cargo, setor
- Foto (futura)
- Contato (futuro)

**Endpoints:**
```
GET /api/me
GET /api/funcionarios/{id}
```

---

#### Feature 5: `dashboard`

**Responsabilidade:**
Apresentar visão geral do sistema com informações relevantes para o usuário (treinamentos próximos, certificados, estatísticas).

**Por que é uma feature?**
- Tela de entrada após login
- Importante para experiência do usuário
- Permite diferentes tipos de usuários (funcionário vs admin)

**Telas iniciais:**
- Dashboard (resumo personalizado)
- Histórico de treinamentos (opcional)

**Dados utilizados:**
- Contadores gerais
- Treinamentos inscritos
- Certificados do usuário
- Próximas datas

**Endpoints:**
```
GET /api/dashboard
GET /api/treinamentos (filtrado)
GET /api/certificados
```

---

### Resumo: Estrutura de Features

```
features/
├── auth/
│   ├── components/
│   ├── screens/
│   ├── services/
│   ├── types/
│   └── index.ts
│
├── dashboard/
│   ├── components/
│   ├── screens/
│   ├── services/
│   ├── types/
│   └── index.ts
│
├── treinamentos/
│   ├── components/
│   ├── screens/
│   ├── services/
│   ├── types/
│   └── index.ts
│
├── certificados/
│   ├── components/
│   ├── screens/
│   ├── services/
│   ├── types/
│   └── index.ts
│
└── perfil/
    ├── components/
    ├── screens/
    ├── services/
    ├── types/
    └── index.ts
```

---

## Conclusão

**Recursos NÃO inclusos como Features:**

- `funcionarios` → apenas suporte ao perfil, não é uma feature completa
- `instrutores` → informação dentro de treinamentos
- `usuarios`, `perfis`, `permissoes` → gerenciamento administrativo (futuro)
- `perfilPermissoes`, `usuarioPerfis` → vínculos internos
- `treinamentoResponsaveis`, `treinamentoInstrutores`, `treinamentoParticipantes` → dados compostos
- `assinaturas` → detalhe técnico
- `auditorias` → funcionalidade futura
- `evidencias` → integrada em treinamentos

**Essa proposta permite:**
✅ Crescimento organizado  
✅ Foco nas funcionalidades do usuário  
✅ Separação clara de responsabilidades  
✅ Base sólida para futuras expansões  
