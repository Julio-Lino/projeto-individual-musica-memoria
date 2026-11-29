const ambiente = process.env.AMBIENTE_PROCESSO || 'producao';
require('dotenv').config({ path: ambiente === 'desenvolvimento' ? '.env.dev' : '.env' });
process.env.AMBIENTE_PROCESSO = ambiente;
var express = require("express");
const auth = require("./src/middleware/auth");
var path = require("path");
var PORTA_APP = process.env.APP_PORT;
var HOST_APP = process.env.APP_HOST;

var app = express();

var indexRouter = require("./src/routes/index");
var usuarioRouter = require("./src/routes/usuarios");
var historiasRouter = require("./src/routes/historias");
var sentimentosRouter = require("./src/routes/sentimentos");
var dashboardRouter = require("./src/routes/dashboard");
var spotifyRouter = require("./src/routes/spotify");
var questionarioRouter = require("./src/routes/questionario");

app.disable('x-powered-by');
app.use((req, res, next) => {
    res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; frame-src https://open.spotify.com; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'" });
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
        const origin = req.get('Origin');
        if (req.get('Sec-Fetch-Site') === 'cross-site' || (origin && origin !== (process.env.APP_ORIGIN || `${req.protocol}://${req.get('host')}`))) return res.status(403).send('Origem não permitida.');
    }
    next();
});
app.use(auth.limit(600, 60000));
app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false, limit: "32kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/historias", historiasRouter);
app.use("/sentimentos", sentimentosRouter);
app.use("/dashboard", dashboardRouter);
app.use("/spotify", spotifyRouter);
app.use("/questionario", questionarioRouter);

app.use((erro, req, res, next) => {
    if (res.headersSent) return next(erro);
    res.status(erro.status === 413 ? 413 : erro.status === 400 ? 400 : 500).send('Não foi possível processar a solicitação.');
});
if (require.main === module) app.listen(PORTA_APP || 3300, () => console.log(`Servidor TrilhaSonora: http://${HOST_APP || 'localhost'}:${PORTA_APP || 3300}`));
module.exports = app;
