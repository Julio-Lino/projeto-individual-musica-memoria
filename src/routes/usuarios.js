var express = require("express");
var router = express.Router();
const auth = require("../middleware/auth");

var usuarioController = require("../controllers/usuarioController");

router.post("/cadastrar", auth.limit(10, 900000), function (req, res) {
    usuarioController.cadastrar(req, res);
});

router.post("/autenticar", auth.limit(15, 900000), function (req, res) {
    usuarioController.autenticar(req, res);
});

router.post("/sair", (req, res) => { auth.logout(req, res); res.sendStatus(204); });
module.exports = router;
