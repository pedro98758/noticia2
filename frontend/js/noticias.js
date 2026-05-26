function alterar_tema() {
    var body = document.body

    if (body.classList.contains("escuro")) {
        body.classList.remove("escuro");
        body.classList.add("claro");
    }
    else {
        body.classList.remove("claro");
        body.classList.add("escuro");
    }
}

function mudar_titulo(element) {
    element.innerText = "Portal Zacarias";
}

function abrir_Lightbox(element) {
    var lightbox = document.getElementById("lightbox");
    var lightbox_img = document.getElementById("lightbox-img");

    lightbox_img.src = element.src;
    lightbox.style.display = "flex";
}

function fechar_Lightbox(){
    document.getElementById("lightbox").style.display = "none";
}

function exibir_noticias(){
    const section = document.getElementById("noticias");

    var noticias = [
        {
            imagem: "../img/news.png",
            titulo: "Estratégias em um Novo Paradigma Globalizado",
            descricao: "Com respaldo nas evidências disponíveis, a determinação clara de objetivos oferece uma interessante oportunidade para verificação da governabilidade em ambientes voláteis. Conforme apontado por diversos estudos, a execução dos pontos do programa desafia a capacidade de equalização de todos os recursos funcionais envolvidos. A partir de reflexões estratégicas, o acompanhamento das preferências de consumo facilita a criação dos contextos operacionais cada vez mais complexos. O que temos que ter sempre em mente é que a análise aprofundada dos indicadores-chave prepara-nos para enfrentar situações atípicas decorrentes dos aprendizados oriundos da experiência acumulada. Tendo em vista as transformações em curso, a valorização da diversidade de pensamento acarreta um processo de reformulação e modernização das condições estruturais subjacentes.",
            link: "http://127.0.0.1:3000/html/noticia.html?vscode-livepreview=true"
        },

        {
            imagem: "../img/news.png",
            titulo: "Estratégias em um Novo Paradigma Globalizado",
            descricao: "Com respaldo nas evidências disponíveis, a determinação clara de objetivos oferece uma interessante oportunidade para verificação da governabilidade em ambientes voláteis. Conforme apontado por diversos estudos, a execução dos pontos do programa desafia a capacidade de equalização de todos os recursos funcionais envolvidos. A partir de reflexões estratégicas, o acompanhamento das preferências de consumo facilita a criação dos contextos operacionais cada vez mais complexos. O que temos que ter sempre em mente é que a análise aprofundada dos indicadores-chave prepara-nos para enfrentar situações atípicas decorrentes dos aprendizados oriundos da experiência acumulada. Tendo em vista as transformações em curso, a valorização da diversidade de pensamento acarreta um processo de reformulação e modernização das condições estruturais subjacentes.",
            link: "http://127.0.0.1:3000/html/noticia.html?vscode-livepreview=true"
        },

        {
            imagem: "../img/noticias.png",
            titulo: "Técnicas para sumir com uma pessoa de 19 anos que usa oculos e que pesa 183 toneladas",
            descricao: "O empenho em analisar a necessidade de renovação processual instiga a construção de consensos estratégicos da maturidade alcançada nos processos de mudança. Com base em dados empíricos, a dinamização das capacidades institucionais demanda um esforço conjunto de alinhamento das regras de conduta normativas. Percebemos, cada vez mais, que a execução dos pontos do programa estimula a padronização de alternativas às soluções ortodoxas. O cuidado em identificar pontos críticos no aumento do diálogo entre os diferentes setores produtivos agrega valor ao estabelecimento das condições inegavelmente apropriadas.",
            link: "http://127.0.0.1:3000/html/noticia.html?vscode-livepreview=true"
        }
    ];

    var html = "";
    noticias.forEach(noticia => {
        html += `
            <article class="nilce">
                <img src="${noticia.imagem}" onclick="abrir_Lightbox(this)" alt="${noticia.titulo}">
                <h2>${noticia.titulo}</h2>
                <p>${noticia.descricao}</p>
                <a href="${noticia.link}">Leia mais sobre...</a>
            </article>
        `;
    });

    section.innerHTML = html;
}