var database = require("../database/config");

function listarPerguntas() {
    var instrucaoSql = `
        SELECT p.id AS idPergunta, p.numero, p.texto,
               a.id AS idAlternativa, a.texto AS alternativa
        FROM pergunta p
        JOIN alternativa a ON a.fk_pergunta = p.id
        ORDER BY p.numero, a.id;
    `;

    return database.executar(instrucaoSql).then(function (linhas) {
        var perguntas = [];

        for (var i = 0; i < linhas.length; i++) {
            var ultima = perguntas[perguntas.length - 1];

            if (ultima == undefined || ultima.id != linhas[i].idPergunta) {
                ultima = {
                    id: linhas[i].idPergunta,
                    numero: linhas[i].numero,
                    texto: linhas[i].texto,
                    alternativas: []
                };
                perguntas.push(ultima);
            }

            ultima.alternativas.push({
                id: linhas[i].idAlternativa,
                texto: linhas[i].alternativa
            });
        }

        return perguntas;
    });
}

function contarPerguntas() {
    return database.executar("SELECT COUNT(*) AS total FROM pergunta;").then(function (linhas) {
        return Number(linhas[0].total);
    });
}

function conferirAlternativas(ids) {
    var instrucaoSql = `
        SELECT COUNT(*) AS encontradas, COUNT(DISTINCT fk_pergunta) AS perguntas
        FROM alternativa WHERE id IN (${ids.map(() => "?").join(",")});
    `;
    return database.executar(instrucaoSql, ids).then(function (linhas) {
        return {
            encontradas: Number(linhas[0].encontradas),
            perguntas: Number(linhas[0].perguntas)
        };
    });
}

function salvarTentativa(idUsuario, humor, artista, musica, idsAlternativas) {
    return database.transacao(async executar => {
        const resultado = await executar('INSERT INTO tentativa (fk_usuario, humor, artista, musica) VALUES (?, ?, ?, ?)', [idUsuario, humor, artista, musica]);
        const valores = idsAlternativas.flatMap(id => [resultado.insertId, id]);
        const marcadores = idsAlternativas.map(() => '(?, ?)').join(',');
        await executar('INSERT INTO resposta (fk_tentativa, fk_alternativa) VALUES ' + marcadores, valores);
        return resultado.insertId;
    });
}
module.exports = { listarPerguntas, contarPerguntas, conferirAlternativas, salvarTentativa };
