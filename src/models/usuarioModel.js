const database = require('../database/config');
const { randomBytes, scrypt, timingSafeEqual, createHash } = require('node:crypto');
const { promisify } = require('node:util');
const derive = promisify(scrypt);
const options = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
async function hash(senha) {
    const salt = randomBytes(16).toString('hex');
    const key = await derive(senha, salt, 64, options);
    return `scrypt$${salt}$${key.toString('hex')}`;
}
async function autenticar(email, senha) {
    const rows = await database.executar('SELECT id, nome, email, senha FROM usuario WHERE email = ? LIMIT 1', [email]);
    const user = rows[0];
    if (!user) { await derive(senha, '00000000000000000000000000000000', 64, options); return []; }
    const stored = user.senha;
    let valid = false;
    if (/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/.test(stored)) {
        const [, salt, key] = stored.split('$');
        valid = timingSafeEqual(await derive(senha, salt, 64, options), Buffer.from(key, 'hex'));
    } else if (/^[a-f0-9]{40}$/i.test(stored)) {
        valid = timingSafeEqual(createHash('sha1').update(senha).digest(), Buffer.from(stored, 'hex'));
        if (valid) await database.executar('UPDATE usuario SET senha = ? WHERE id = ? AND senha = ?', [await hash(senha), user.id, stored]);
    }
    return valid ? [{ id: user.id, nome: user.nome, email: user.email }] : [];
}
async function cadastrar(nome, email, senha) {
    return database.executar('INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)', [nome, email, await hash(senha)]);
}
module.exports = { autenticar, cadastrar };
