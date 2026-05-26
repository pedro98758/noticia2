DROP DATABASE IF EXISTS noticiario;
CREATE DATABASE IF NOT EXISTS noticiario;
USE noticiario;
CREATE TABLE noticias (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(250) NOT NULL,
    conteudo TEXT NOT NULL,
    caminhoImagem VARCHAR(250),
    link VARCHAR(250)
);
INSERT INTO noticias (
    titulo,
    conteudo,
    caminhoImagem,
    link
) VALUES (
    'Estratégias em um Novo Paradigma Globalizado',
    'Com respaldo nas evidências disponíveis, a determinação clara de objetivos oferece uma interessante oportunidade para verificação da governabilidade em ambientes voláteis. Conforme apontado por diversos estudos, a execução dos pontos do programa desafia a capacidade de equalização de todos os recursos funcionais envolvidos. A partir de reflexões estratégicas, o acompanhamento das preferências de consumo facilita a criação dos contextos operacionais cada vez mais complexos. O que temos que ter sempre em mente é que a análise aprofundada dos indicadores-chave prepara-nos para enfrentar situações atípicas decorrentes dos aprendizados oriundos da experiência acumulada. Tendo em vista as transformações em curso, a valorização da diversidade de pensamento acarreta um processo de reformulação e modernização das condições estruturais subjacentes.',
    '../img/news.png',
    'http://127.0.0.1:3000/html/noticia.html?vscode-livepreview=true'
);
SELECT 
    titulo,
    conteudo,
    caminhoImagem,
    link
FROM
    noticias;
