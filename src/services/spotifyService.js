

var URL_TOKEN = "https://accounts.spotify.com/api/token";
var URL_API = "https://api.spotify.com/v1";

var TEMPO_LIMITE_MS = 5000;

var token = null;
var tokenExpiraEm = 0;

var cacheMusicas = Object.create(null);
var cacheArtistas = Object.create(null);

function obterToken() {
    if (token != null && Date.now() < tokenExpiraEm) {
        return Promise.resolve(token);
    }

    var clientId = process.env.SPOTIFY_CLIENT_ID;
    var clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        return Promise.reject(new Error("SPOTIFY_NAO_CONFIGURADO"));
    }

    var credenciais = Buffer.from(clientId + ":" + clientSecret).toString("base64");

    return fetch(URL_TOKEN, {
        method: "POST",
        headers: {
            "Authorization": "Basic " + credenciais,
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "grant_type=client_credentials",
        signal: AbortSignal.timeout(TEMPO_LIMITE_MS)
    })
        .then(function (resposta) {
            if (resposta.status >= 500) {
                throw new Error("SPOTIFY_ERRO_" + resposta.status);
            }
            if (resposta.status == 400 || resposta.status == 401) {
                throw new Error("SPOTIFY_CHAVES_INVALIDAS");
            }
            if (!resposta.ok) {
                throw new Error("SPOTIFY_ERRO_" + resposta.status);
            }
            return resposta.json();
        })
        .then(function (json) {
            token = json.access_token;

            tokenExpiraEm = Date.now() + (json.expires_in - 60) * 1000;
            return token;
        });
}

function chamar(caminho) {
    return obterToken()
        .then(function (tokenAtual) {
            return fetch(URL_API + caminho, {
                headers: { "Authorization": "Bearer " + tokenAtual },
                signal: AbortSignal.timeout(TEMPO_LIMITE_MS)
            });
        })
        .then(function (resposta) {
            if (!resposta.ok) {

                return resposta.text().then(function (corpo) {
                    console.log("\nO Spotify respondeu " + resposta.status + " em " + caminho + ": " + corpo.slice(0, 200));
                    throw new Error("SPOTIFY_ERRO_" + resposta.status);
                });
            }
            return resposta.json();
        });
}

function escolherCapa(track) {
    var imagens = (track.album && track.album.images) ? track.album.images : [];
    if (imagens.length == 0) {
        return null;
    }
    var imagem = imagens[1] || imagens[0];
    return imagem.url;
}

function formatarMusica(track) {
    var artista = (track.artists && track.artists.length > 0) ? track.artists[0] : {};

    return {
        idSpotify: track.id,
        musica: track.name,
        artista: artista.name || "Artista desconhecido",
        idArtista: artista.id || null,
        capa: escolherCapa(track),
        fotoArtista: null
    };
}

function buscar(texto) {
    var caminho = "/search?type=track&limit=8&q=" + encodeURIComponent(texto);

    return chamar(caminho).then(function (json) {
        var itens = (json.tracks && json.tracks.items) ? json.tracks.items : [];
        var lista = [];

        for (var i = 0; i < itens.length; i++) {
            if (itens[i] && itens[i].id) {
                lista.push(formatarMusica(itens[i]));
            }
        }
        return lista;
    });
}

function buscarFotoArtista(idArtista) {
    if (!idArtista) {
        return Promise.resolve(null);
    }
    if (cacheArtistas[idArtista] !== undefined) {
        return Promise.resolve(cacheArtistas[idArtista]);
    }

    return chamar("/artists/" + idArtista)
        .then(function (artista) {
            var imagens = artista.images || [];
            var foto = imagens.length > 0 ? (imagens[1] || imagens[0]).url : null;
            if (Object.keys(cacheArtistas).length >= 1000) cacheArtistas = Object.create(null);
            cacheArtistas[idArtista] = foto;
            return foto;
        })
        .catch(function () {

            return null;
        });
}

function buscarUma(idSpotify) {
    if (cacheMusicas[idSpotify]) {
        return Promise.resolve(cacheMusicas[idSpotify]);
    }

    return chamar("/tracks/" + idSpotify)
        .then(function (track) {
            var musica = formatarMusica(track);
            return buscarFotoArtista(musica.idArtista).then(function (foto) {
                musica.fotoArtista = foto;
                if (Object.keys(cacheMusicas).length >= 1000) cacheMusicas = Object.create(null);
                cacheMusicas[idSpotify] = musica;
                return musica;
            });
        })
        .catch(function (erro) {

            if (erro.message == "SPOTIFY_NAO_CONFIGURADO" || erro.message == "SPOTIFY_CHAVES_INVALIDAS" || erro.message == "SPOTIFY_ERRO_403") {
                throw erro;
            }

            return null;
        });
}

function buscarVarias(ids) {
    var promessas = [];

    for (var i = 0; i < ids.length; i++) {
        promessas.push(buscarUma(ids[i]));
    }

    return Promise.all(promessas).then(function (resultados) {
        var lista = [];
        for (var i = 0; i < resultados.length; i++) {
            if (resultados[i] != null) {
                lista.push(resultados[i]);
            }
        }
        return lista;
    });
}

module.exports = {
    buscar,
    buscarVarias
};
