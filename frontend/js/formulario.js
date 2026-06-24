function alterar_tema() {
    var body = document.body;

    if (body.classList.contains("escuro")) {
        body.classList.remove("escuro");
        body.classList.add("claro");
    }
    else {
        body.classList.remove("claro");
        body.classList.add("escuro");
    }
}

async function cadastrar_noticia() {

    const titulo = document.getElementById("titulo").value;
    const conteudo = document.getElementById("conteudo").value;
    const caminhoImagem = document.getElementById("caminhoImagem").value;
    const link = document.getElementById("link").value;

    const mensagem = document.getElementById("mensagem");

    if (
        titulo == "" ||
        conteudo == "" ||
        caminhoImagem == "" ||
        link == ""
    ) {
        mensagem.innerText = "Preencha todos os campos!";
        return;
    }

    const noticia = {
        titulo: titulo,
        conteudo: conteudo,
        caminhoImagem: caminhoImagem,
        link: link
    };

    try {

        const resposta = await fetch(
            "https://noticias-backend-production-6a5b.up.railway.app/noticias",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(noticia)
            }
        );

        const resultado = await resposta.json();

        if (resultado.insertId) {

            mensagem.innerText =
                `Notícia cadastrada com sucesso! ID ${resultado.insertId}`;

            document.getElementById("titulo").value = "";
            document.getElementById("conteudo").value = "";
            document.getElementById("caminhoImagem").value = "";
            document.getElementById("link").value = "";

        }
        else {
            mensagem.innerText = "Erro ao cadastrar notícia.";
        }

    }
    catch (erro) {

        mensagem.innerText = "Erro ao conectar com o servidor.";
        console.error(erro);

    }
}