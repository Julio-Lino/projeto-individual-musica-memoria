const crypto = require('node:crypto');
const sessions = new Map();
const lifetime = 8 * 60 * 60 * 1000;
const cookieOptions = { httpOnly: true, sameSite: 'strict', secure: process.env.COOKIE_SECURE === 'true', path: '/' };
function token(req) {
    const match = (req.headers.cookie || '').match(/(?:^|;\s*)ts_session=([a-f0-9]{64})(?:;|$)/);
    return match ? match[1] : null;
}
function logout(req, res) {
    sessions.delete(token(req));
    res.clearCookie('ts_session', cookieOptions);
}
function login(req, res, user) {
    sessions.delete(token(req));
    if (sessions.size >= 10000) sessions.delete(sessions.keys().next().value);
    const key = crypto.randomBytes(32).toString('hex');
    sessions.set(key, { id: user.id, expires: Date.now() + lifetime });
    res.cookie('ts_session', key, { ...cookieOptions, maxAge: lifetime });
}
function requireAuth(req, res, next) {
    const key = token(req);
    const session = sessions.get(key);
    if (!session || session.expires <= Date.now()) {
        sessions.delete(key);
        return res.status(401).send('Entre novamente para continuar.');
    }
    req.userId = session.id;
    res.set('Cache-Control', 'no-store');
    next();
}
function owner(req, res, next) {
    if (String(req.params.idUsuario) !== String(req.userId)) return res.status(403).send('Acesso negado.');
    next();
}
setInterval(() => {
    for (const [key, session] of sessions) if (session.expires <= Date.now()) sessions.delete(key);
}, 60000).unref();
function limit(max, windowMs) {
    const hits = new Map();
    setInterval(() => { for (const [key, value] of hits) if (value.end <= Date.now()) hits.delete(key); }, windowMs).unref();
    return (req, res, next) => {
        const key = req.ip;
        let entry = hits.get(key);
        if (!entry || entry.end <= Date.now()) {
            if (hits.size >= 10000 && !hits.has(key)) return res.status(429).send('Tente novamente mais tarde.');
            entry = { count: 0, end: Date.now() + windowMs };
            hits.set(key, entry);
        }
        if (++entry.count > max) return res.status(429).set('Retry-After', String(Math.ceil((entry.end - Date.now()) / 1000))).send('Muitas solicitações. Tente novamente mais tarde.');
        next();
    };
}
module.exports = { login, logout, requireAuth, owner, limit };
