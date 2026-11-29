var express = require("express");
var router = express.Router();
const auth = require("../middleware/auth");

var spotifyController = require("../controllers/spotifyController");

router.get("/buscar", auth.requireAuth, auth.limit(30, 60000), function (req, res) {
    spotifyController.buscar(req, res);
});

router.get("/musicas", auth.limit(30, 60000), function (req, res) {
    spotifyController.musicas(req, res);
});

module.exports = router;
