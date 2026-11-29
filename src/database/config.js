const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT || 3306),
    connectionLimit: 10,
    queueLimit: 50,
    multipleStatements: false,
    charset: 'utf8mb4'
});
async function executar(instrucao, valores = []) {
    const [resultado] = await pool.execute(instrucao, valores);
    return resultado;
}
async function transacao(operacao) {
    const conexao = await pool.getConnection();
    try {
        await conexao.beginTransaction();
        const resultado = await operacao(async (sql, valores = []) => {
            const [linhas] = await conexao.execute(sql, valores);
            return linhas;
        });
        await conexao.commit();
        return resultado;
    } catch (erro) {
        await conexao.rollback();
        throw erro;
    } finally { conexao.release(); }
}
module.exports = { executar, transacao };
