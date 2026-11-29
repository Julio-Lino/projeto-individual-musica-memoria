

function validarSessao() {
    var email = sessionStorage.EMAIL_USUARIO;
    var nome = sessionStorage.NOME_USUARIO;

    var b_usuario = document.getElementById("b_usuario");

    if (email != null && nome != null) {
        if (b_usuario != null) {
            b_usuario.textContent = nome;
        }
    } else {
        window.location = "/login.html";
    }
}

async function limparSessao() {
    try {
        const resposta = await fetch("/usuarios/sair", { method: "POST" });
        if (!resposta.ok) throw new Error();
    } catch { alert("Não foi possível encerrar a sessão. Tente novamente."); return; }
    sessionStorage.clear();
    window.location = "/login.html";
}
