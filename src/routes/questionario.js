var express = require("express");
var router = express.Router();
const auth = require("../middleware/auth");

var questionarioController = require("../controllers/questionarioController");

router.get("/perguntas", function (req, res) {
    questionarioController.perguntas(req, res);
});

router.post("/responder/:idUsuario", auth.requireAuth, auth.owner, function (req, res) {
    questionarioController.responder(req, res);
});

module.exports = router;
