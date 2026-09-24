import pool from '../data/index.js';

// Lista todos os usuários, ou filtra por nome se informado
export const consultar = async (filtro = '') => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'SELECT id, email, nome, created_at, updated_at FROM usuarios WHERE nome LIKE ?';
        const [dados] = await cx.query(cmdSql, [`%${filtro}%`]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Busca um único usuário pelo id
export const consultarPorId = async (id) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'SELECT id, email, nome, created_at, updated_at FROM usuarios WHERE id = ?';
        const [dados] = await cx.query(cmdSql, [id]);
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Cadastra um novo usuário e retorna o registro criado
export const cadastrar = async (email, nome, senha) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'INSERT INTO usuarios (email, nome, senha) VALUES (?, ?, ?)';
        await cx.query(cmdSql, [email, nome, senha]);

        const [result] = await cx.query('SELECT LAST_INSERT_ID() as lastId');
        const lastId = result[0].lastId;

        const [dados] = await cx.query(
            'SELECT id, email, nome, created_at, updated_at FROM usuarios WHERE id = ?',
            [lastId]
        );
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Atualiza os dados de um usuário existente
export const atualizar = async (id, email, nome, senha) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'UPDATE usuarios SET email = ?, nome = ?, senha = ? WHERE id = ?';
        await cx.query(cmdSql, [email, nome, senha, id]);

        const [dados] = await cx.query(
            'SELECT id, email, nome, created_at, updated_at FROM usuarios WHERE id = ?',
            [id]
        );
        cx.release();
        return dados;
    } catch (error) {
        throw error;
    }
};

// Remove um usuário pelo id
export const excluir = async (id) => {
    try {
        const cx = await pool.getConnection();
        const cmdSql = 'DELETE FROM usuarios WHERE id = ?';
        const [result] = await cx.query(cmdSql, [id]);
        cx.release();
        return result.affectedRows;
    } catch (error) {
        throw error;
    }
};
