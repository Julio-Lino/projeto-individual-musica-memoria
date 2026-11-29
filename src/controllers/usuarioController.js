const usuarioModel = require('../models/usuarioModel');
const auth = require('../middleware/auth');
function emailValido(email) { return typeof email === 'string' && email.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
async function autenticar(req, res) {
    const { emailServer: email, senhaServer: senha } = req.body || {};
    if (!emailValido(email) || typeof senha !== 'string' || !senha.length || senha.length > 256) return res.status(400).send('E-mail ou senha inválidos.');
    try {
        const [user] = await usuarioModel.autenticar(email.trim(), senha);
        if (!user) return res.status(403).send('E-mail e/ou senha inválidos.');
        auth.login(req, res, user);
        res.set('Cache-Control', 'no-store').json(user);
    } catch (error) { console.error('Falha no login', error.code || error.name); res.status(500).send('Erro no servidor ao entrar.'); }
}
async function cadastrar(req, res) {
    const { nomeServer: nome, emailServer: email, senhaServer: senha } = req.body || {};
    if (typeof nome !== 'string' || !nome.trim() || nome.trim().length > 100 || !emailValido(email) || typeof senha !== 'string' || senha.length < 8 || senha.length > 256 || !/\p{L}/u.test(senha) || !/\d/.test(senha)) return res.status(400).send('Confira nome, e-mail e senha (8 a 256 caracteres, letra e número).');
    try { await usuarioModel.cadastrar(nome.trim(), email.trim(), senha); res.status(201).json({ sucesso: true }); }
    catch (error) { res.status(error.code === 'ER_DUP_ENTRY' ? 409 : 500).send(error.code === 'ER_DUP_ENTRY' ? 'Este e-mail já está cadastrado.' : 'Erro ao cadastrar.'); }
}
module.exports = { autenticar, cadastrar };
