var historiaModel = require("../models/historiaModel");

function responderErro(res, erro, mensagem) {
    console.log("\n" + mensagem + " Erro: ", erro.code || erro.name);
    res.status(500).send(mensagem);
}

function vazio(valor) {
    return typeof valor !== "string" && typeof valor !== "number" || String(valor).trim() == "";
}

function dadosValidos(musica, artista, relato, spotify, sentimento) {
    return typeof musica === 'string' && musica.trim().length <= 100 && typeof artista === 'string' && artista.trim().length <= 100 && typeof relato === 'string' && relato.trim().length <= 2000 && (spotify == null || spotify === '' || typeof spotify === 'string' && /^[A-Za-z0-9]{22}$/.test(spotify)) && /^[1-9][0-9]{0,9}$/.test(String(sentimento)) && (typeof sentimento === "string" || typeof sentimento === "number");
}
function listar(req, res) {
    historiaModel.listar()
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            responderErro(res, erro, "Houve um erro ao buscar as histórias.");
        });
}

function listarPorUsuario(req, res) {
    historiaModel.listarPorUsuario(req.params.idUsuario)
        .then(function (resultado) {
            res.json(resultado);
        })
        .catch(function (erro) {
            responderErro(res, erro, "Houve um erro ao buscar as histórias do usuário.");
        });
}

function publicar(req, res) {
    var idUsuario = req.params.idUsuario;
    var musica = req.body.musicaServer;
    var artista = req.body.artistaServer;
    var idSpotify = req.body.idSpotifyServer;
    var relato = req.body.relatoServer;
    var idSentimento = req.body.idSentimentoServer;

    if (!dadosValidos(musica, artista, relato, idSpotify, idSentimento)) {
        return res.status(400).send("Dados da história inválidos.");
    }
    if (vazio(musica)) {
        res.status(400).send("O nome da música está indefinido!");
    } else if (vazio(artista)) {
        res.status(400).send("O artista está indefinido!");
    } else if (vazio(relato)) {
        res.status(400).send("O relato está indefinido!");
    } else if (vazio(idSentimento)) {
        res.status(400).send("O sentimento está indefinido!");
    } else if (vazio(idUsuario)) {
        res.status(403).send("O id do usuário está indefinido!");
    } else {
        historiaModel.publicar(musica.trim(), artista.trim(), idSpotify, relato.trim(), idSentimento, idUsuario)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                responderErro(res, erro, "Houve um erro ao publicar a história.");
            });
    }
}

function editar(req, res) {
    var idHistoria = req.params.idHistoria;
    if (!/^[1-9][0-9]{0,9}$/.test(idHistoria)) return res.status(400).send("História inválida.");
    var idUsuario = req.userId;
    var musica = req.body.musicaServer;
    var artista = req.body.artistaServer;
    var idSpotify = req.body.idSpotifyServer;
    var relato = req.body.relatoServer;
    var idSentimento = req.body.idSentimentoServer;

    if (!dadosValidos(musica, artista, relato, idSpotify, idSentimento) || vazio(musica) || vazio(artista) || vazio(relato) || vazio(idSentimento) || vazio(idUsuario)) {
        res.status(400).send("Há dados indefinidos na edição!");
    } else {
        historiaModel.editar(idHistoria, idUsuario, musica.trim(), artista.trim(), idSpotify, relato.trim(), idSentimento)
            .then(function (resultado) {
                if (resultado.affectedRows == 0) {
                    res.status(403).send("Você só pode editar as suas próprias histórias.");
                } else {
                    res.json(resultado);
                }
            })
            .catch(function (erro) {
                responderErro(res, erro, "Houve um erro ao editar a história.");
            });
    }
}

function deletar(req, res) {
    historiaModel.deletar(req.params.idHistoria, req.params.idUsuario)
        .then(function (resultado) {
            if (resultado.affectedRows == 0) {
                res.status(403).send("Você só pode apagar as suas próprias histórias.");
            } else {
                res.json(resultado);
            }
        })
        .catch(function (erro) {
            responderErro(res, erro, "Houve um erro ao apagar a história.");
        });
}

module.exports = {
    listar,
    listarPorUsuario,
    publicar,
    editar,
    deletar
};
