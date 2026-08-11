# Especificação da Feature de Treinamentos

## Objetivo

A feature de treinamentos deve permitir que o usuário visualize a lista de treinamentos disponíveis e acesse o detalhe de um treinamento específico.

## Responsabilidade

A feature resolve o problema de consulta e acompanhamento dos treinamentos pelo usuário autenticado.

## Telas previstas

- TreinamentosListScreen
- TreinamentoDetailScreen

## Dados esperados

- id
- titulo
- descricao
- cargaHoraria
- status
- dataInicio
- dataTermino
- instrutores
- responsaveis
- participantes
- evidencias

## Endpoints envolvidos

- GET /api/treinamentos
- GET /api/treinamentos/{id}
- GET /api/treinamentos/{id}/completo

## Fluxo

1. O usuário entra na tela de lista de treinamentos.
2. A screen dispara o hook de consultas.
3. O hook chama o service da feature.
4. O service acessa o cliente HTTP em core.
5. O retorno é exibido na interface.

## Regras de implementação

- A tela não deve chamar axios, fetch ou qualquer infraestrutura HTTP diretamente.
- A feature deve manter suas types e serviços dentro da própria área.
- Os dados completos devem aparecer apenas quando a API retornar o recurso de detalhe completo.
