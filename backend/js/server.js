import express from 'express';
import cors from 'cors';
import executarQuery from './db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/noticias', async (req, res) =>{
    let query = `
        SELECT
            id,
            titulo,
            conteudo,
            caminhoImagem,
            link
        FROM
            noticias
        
    `;
    let resultado = await executarQuery(query);
    res.send(resultado[0]);
});

app.post('/noticias', async (req, res) => {
    try {
        const query = `
            INSERT INTO noticias (
                titulo,
                conteudo,
                caminhoImagem,
                link
            ) VALUES (
                ?,
                ?,
                ?,
                ?
            )
        `;

        const noticia = [
            req.body.titulo,
            req.body.conteudo,
            req.body.caminhoImagem,
            req.body.link
        ];

        const resultado = await executarQuery(query, noticia);

        res.send({
            insertId: resultado[0].insertId
        });

    } catch (erro) {
        res.status(500).send({
            insertId: null
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor online em http://localhost:3000");
});
