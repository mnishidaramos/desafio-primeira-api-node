# README.md

# Primeira API Node.js

Este projeto é uma API REST desenvolvida com [Fastify](https://www.fastify.io/) e [Drizzle ORM](https://orm.drizzle.team/) para gerenciar cursos e usuários em um banco de dados PostgreSQL.

## Funcionalidades

- **Criar curso:** Adiciona um novo curso ao banco de dados.
- **Listar cursos:** Retorna todos os cursos cadastrados.
- **Buscar curso por ID:** Retorna os detalhes de um curso específico.

## Tecnologias Utilizadas

- Node.js
- TypeScript
- Fastify
- Drizzle ORM
- PostgreSQL
- Zod (validação de dados)
- Swagger (documentação automática)
- Docker (para banco de dados)

## Como executar

### 1. Instale as dependências

```sh
npm install
```

### 2. Configure o banco de dados

Utilize o Docker para subir o PostgreSQL:

```sh
docker-compose up -d
```

### 3. Configure as variáveis de ambiente

Edite o arquivo `.env` conforme necessário:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/desafio"
NODE_ENV=development
```

### 4. Execute as migrações

```sh
npm run db:migrate
```

### 5. Inicie o servidor

```sh
npm run dev
```

O servidor estará disponível em `http://localhost:3333`.

## Documentação da API

Acesse a documentação interativa em: [http://localhost:3333/docs](http://localhost:3333/docs) (apenas em ambiente de desenvolvimento).

## Exemplos de requisições

Veja exemplos em [`requisicoes.http`](requisicoes.http).

## Estrutura do Projeto

- [`server.ts`](server.ts): Arquivo principal do servidor Fastify.
- [`src/routes/`](src/routes/): Rotas da API.
- [`src/database/`](src/database/): Configuração do banco de dados e schema.
- [`drizzle/`](drizzle/): Migrações e metadados do Drizzle ORM.

## Scripts úteis

- `npm run dev`: Inicia o servidor em modo desenvolvimento.
- `npm run db:migrate`: Executa as migrações do banco de dados.
- `npm run db:generate`: Gera arquivos de migração.
- `npm run db:studio`: Abre o Drizzle Studio para gerenciar o banco.

## Licença

Este projeto está

## Fluxo Principal da Aplicação

```mermaid
flowchart TD
    A[Requisição HTTP recebida] --> B{Rota}
    B -->|POST /courses| C[Validação do corpo com Zod]
    C --> D[Criação do curso no banco de dados]
    D --> E[Retorna dados do curso criado]

    B -->|GET /courses| F[Consulta todos os cursos]
    F --> G[Retorna lista de cursos]

    B -->|GET /courses/:id| H[Consulta curso por ID]
    H --> I[Retorna dados do curso]

    E --> J[Resposta HTTP]
    G --> J
    I --> J
```
