var express = require("express");
var router = express.Router();
const auth = require("../middleware/auth");

var dashboardController = require("../controllers/dashboardController");

router.get("/sentimentos", function (req, res) {
    dashboardController.sentimentosMaisPublicados(req, res);
});

router.get("/artistas", function (req, res) {
    dashboardController.artistasMaisLembrados(req, res);
});

router.get("/comunidade", auth.requireAuth, function (req, res) {
    dashboardController.comunidade(req, res);
});

router.get("/pessoal/:idUsuario", auth.requireAuth, auth.owner, function (req, res) {
    dashboardController.pessoal(req, res);
});

module.exports = router;
