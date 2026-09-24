import express from 'express';
import cors from 'cors';
import * as Usuarios from './service/usuario.js';
import * as Tarefas from './service/tarefa.js';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.status(200).json({ result: 'ok' });
});

// ========== USUÁRIOS ==========

// Lista todos os usuários (ou filtra por nome: /usuario?nome=joao)
app.get('/usuario', async (req, res) => {
    try {
        const nome = req.query.nome;
        const result = await Usuarios.consultar(nome);

        if (result.length > 0) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ erro: 'Nenhum usuário encontrado' });
        }
    } catch (error) {
        console.error('Erro ao consultar usuários:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Busca um usuário específico pelo id
app.get('/usuario/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Usuarios.consultarPorId(id);

        if (result.length > 0) {
            res.status(200).json(result[0]);
        } else {
            res.status(404).json({ erro: 'Usuário não encontrado' });
        }
    } catch (error) {
        console.error('Erro ao consultar usuário por id:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Cadastra um novo usuário
app.post('/usuario', async (req, res) => {
    try {
        const { email, nome, senha } = req.body;

        if (!email || !nome || !senha) {
            return res.status(400).json({ erro: 'Campos email, nome e senha são obrigatórios' });
        }

        const novoUsuario = await Usuarios.cadastrar(email, nome, senha);
        res.status(201).json(novoUsuario[0]);
    } catch (error) {
        console.error('Erro ao cadastrar usuário:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Atualiza um usuário existente
app.put('/usuario/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { email, nome, senha } = req.body;

        if (!email || !nome || !senha) {
            return res.status(400).json({ erro: 'Campos email, nome e senha são obrigatórios' });
        }

        const usuarioAtualizado = await Usuarios.atualizar(id, email, nome, senha);

        if (usuarioAtualizado.length > 0) {
            res.status(200).json(usuarioAtualizado[0]);
        } else {
            res.status(404).json({ erro: 'Usuário não encontrado' });
        }
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Remove um usuário
app.delete('/usuario/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const linhasRemovidas = await Usuarios.excluir(id);

        if (linhasRemovidas > 0) {
            res.status(200).json({ mensagem: 'Usuário removido com sucesso' });
        } else {
            res.status(404).json({ erro: 'Usuário não encontrado' });
        }
    } catch (error) {
        console.error('Erro ao excluir usuário:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// ========== TAREFAS ==========

// Lista tarefas, com filtros opcionais: /tarefa?usuario=1&status=PENDENTE
app.get('/tarefa', async (req, res) => {
    try {
        const fkUsuarioId = req.query.usuario;
        const status = req.query.status;
        const result = await Tarefas.consultar(fkUsuarioId, status);

        if (result.length > 0) {
            res.status(200).json(result);
        } else {
            res.status(404).json({ erro: 'Nenhuma tarefa encontrada' });
        }
    } catch (error) {
        console.error('Erro ao consultar tarefas:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Busca uma tarefa específica pelo id
app.get('/tarefa/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Tarefas.consultarPorId(id);

        if (result.length > 0) {
            res.status(200).json(result[0]);
        } else {
            res.status(404).json({ erro: 'Tarefa não encontrada' });
        }
    } catch (error) {
        console.error('Erro ao consultar tarefa por id:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Cadastra uma nova tarefa
app.post('/tarefa', async (req, res) => {
    try {
        const { fk_usuario_id, titulo, descricao, data } = req.body;

        if (!fk_usuario_id || !titulo) {
            return res.status(400).json({ erro: 'Campos fk_usuario_id e titulo são obrigatórios' });
        }

        const novaTarefa = await Tarefas.cadastrar(fk_usuario_id, titulo, descricao, data);
        res.status(201).json(novaTarefa[0]);
    } catch (error) {
        console.error('Erro ao cadastrar tarefa:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Atualiza uma tarefa existente
app.put('/tarefa/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { titulo, descricao, data, status } = req.body;

        if (!titulo) {
            return res.status(400).json({ erro: 'Campo titulo é obrigatório' });
        }

        const tarefaAtualizada = await Tarefas.atualizar(id, titulo, descricao, data, status);

        if (tarefaAtualizada.length > 0) {
            res.status(200).json(tarefaAtualizada[0]);
        } else {
            res.status(404).json({ erro: 'Tarefa não encontrada' });
        }
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Marca uma tarefa como concluída
app.patch('/tarefa/:id/concluir', async (req, res) => {
    try {
        const id = req.params.id;
        const tarefaConcluida = await Tarefas.concluir(id);

        if (tarefaConcluida.length > 0) {
            res.status(200).json(tarefaConcluida[0]);
        } else {
            res.status(404).json({ erro: 'Tarefa não encontrada' });
        }
    } catch (error) {
        console.error('Erro ao concluir tarefa:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Remove uma tarefa
app.delete('/tarefa/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const linhasRemovidas = await Tarefas.excluir(id);

        if (linhasRemovidas > 0) {
            res.status(200).json({ mensagem: 'Tarefa removida com sucesso' });
        } else {
            res.status(404).json({ erro: 'Tarefa não encontrada' });
        }
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

app.listen(3000, () => {
    const data = new Date();
    console.log(`Sistema inicializado: \nInf:${data}`);
    console.log('http://localhost:3000/');
});
