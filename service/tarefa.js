import pool from '../data/index.js';


export const consultar = async (fkUsuarioId, status) => {
    try {
        const cx = await pool.getConnection();
        let cmdSql = 'SELECT * FROM tarefas WHERE 1 = 1';
        const parametros = [];

        if (fkUsuarioId) {
            cmdSql += ' AND fk_usuario_id = ?';
            parametros.push(fkUsuarioId);
        }

        if (status) {
            cmdSql += ' AND status = ?';
            parametros.push(status);
        }

        const [dados] = await cx.query(cmdSql, parametros);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Busca uma única tarefa pelo id
export const consultarPorId = async (id) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'SELECT * FROM tarefas WHERE id = ?';
        const [dados] = await cx.query(cmdSql, [id]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Cadastra uma nova tarefa vinculada a um usuário
export const cadastrar = async (fkUsuarioId, titulo, descricao, data) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'INSERT INTO tarefas (fk_usuario_id, titulo, descricao, data) VALUES (?, ?, ?, ?)';
        await cx.query(cmdSql, [fkUsuarioId, titulo, descricao, data]);

        const [result] = await cx.query('SELECT LAST_INSERT_ID() as lastId');
        const lastId = result[0].lastId;

        const [dados] = await cx.query('SELECT * FROM tarefas WHERE id = ?', [lastId]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Atualiza os dados de uma tarefa existente
export const atualizar = async (id, titulo, descricao, data, status) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'UPDATE tarefas SET titulo = ?, descricao = ?, data = ?, status = ? WHERE id = ?';
        await cx.query(cmdSql, [titulo, descricao, data, status, id]);

        const [dados] = await cx.query('SELECT * FROM tarefas WHERE id = ?', [id]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Marca uma tarefa como concluída
export const concluir = async (id) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = "UPDATE tarefas SET status = 'CONCLUIDA' WHERE id = ?";
        await cx.query(cmdSql, [id]);

        const [dados] = await cx.query('SELECT * FROM tarefas WHERE id = ?', [id]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Remove uma tarefa pelo id
export const excluir = async (id) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'DELETE FROM tarefas WHERE id = ?';
        const [result] = await cx.query(cmdSql, [id]);
        cx.release();
        return result.affectedRows;
    } catch (error) {
        throw error;
    }
};
