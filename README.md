# API - Usuários e Tarefas

API REST simples para o sistema de tarefas (to-do list), baseada no banco `Banco Atividade.sql`.

## Estrutura do banco

- **usuarios**: id, email, nome, senha, created_at, updated_at
- **tarefas**: id, fk_usuario_id, titulo, descricao, data, status (PENDENTE / CONCLUIDA), created_at, updated_at
  - `tarefas.fk_usuario_id` referencia `usuarios.id`

## Estrutura do projeto

```
api/
├── data/
│   └── index.js        -> conexão com o banco (pool mysql2)
├── service/
│   ├── usuario.js       -> queries de usuários
│   └── tarefa.js        -> queries de tarefas
├── index.js              -> rotas da API (Express)
└── package.json
```

Mesmo padrão do exemplo `base_para_replicar`: rota chama o `service`, o `service` fala com o banco.

## Como rodar

1. Crie o banco executando o script `Banco Atividade.sql` no MySQL.
2. Ajuste `data/index.js` se seu MySQL tiver usuário/senha diferentes.
3. Instale as dependências:
   ```
   npm install
   ```
4. Inicie a API:
   ```
   npm start
   ```
5. A API sobe em `http://localhost:3000`.

## Rotas

### Usuários

| Método | Rota            | Descrição                          |
|--------|-----------------|-------------------------------------|
| GET    | /usuario        | Lista usuários (filtro opcional `?nome=`) |
| GET    | /usuario/:id    | Busca um usuário pelo id            |
| POST   | /usuario        | Cadastra usuário (`email`, `nome`, `senha`) |
| PUT    | /usuario/:id    | Atualiza usuário (`email`, `nome`, `senha`) |
| DELETE | /usuario/:id    | Remove um usuário                   |

### Tarefas

| Método | Rota                   | Descrição                                 |
|--------|------------------------|---------------------------------------------|
| GET    | /tarefa                | Lista tarefas (filtros opcionais `?usuario=` e `?status=`) |
| GET    | /tarefa/:id            | Busca uma tarefa pelo id                    |
| POST   | /tarefa                | Cadastra tarefa (`fk_usuario_id`, `titulo`, `descricao`, `data`) |
| PUT    | /tarefa/:id            | Atualiza tarefa (`titulo`, `descricao`, `data`, `status`) |
| PATCH  | /tarefa/:id/concluir   | Marca a tarefa como CONCLUIDA               |
| DELETE | /tarefa/:id            | Remove uma tarefa                           |

### Exemplo de cadastro de usuário

```json
POST /usuario
{
  "email": "joao@email.com",
  "nome": "João",
  "senha": "123456"
}
```

### Exemplo de cadastro de tarefa

```json
POST /tarefa
{
  "fk_usuario_id": 1,
  "titulo": "Estudar Node.js",
  "descricao": "Revisar módulo de API REST",
  "data": "2026-09-30 18:00:00"
}
```

## Observação sobre senha

Por simplicidade, a senha é salva como veio no corpo da requisição. Para um projeto real, seria necessário aplicar hash (ex: bcrypt) antes de salvar no banco.
