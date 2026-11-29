var express = require("express");
var router = express.Router();
const auth = require("../middleware/auth");

var historiaController = require("../controllers/historiaController");

router.get("/listar", function (req, res) {
    historiaController.listar(req, res);
});

router.get("/listar/:idUsuario", auth.requireAuth, auth.owner, function (req, res) {
    historiaController.listarPorUsuario(req, res);
});

router.post("/publicar/:idUsuario", auth.requireAuth, auth.owner, function (req, res) {
    historiaController.publicar(req, res);
});

router.put("/editar/:idHistoria", auth.requireAuth, function (req, res) {
    historiaController.editar(req, res);
});

router.delete("/deletar/:idHistoria/:idUsuario", auth.requireAuth, auth.owner, function (req, res) {
    historiaController.deletar(req, res);
});

module.exports = router;
