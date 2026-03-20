//importação via commonJS
//rotas
//listener

import express from "express";
const app = express();
const porta = 8000;

app.get("/", (request, response) => {

    response.send("Api funcionando!");

});

app.get("/infonet3", (request, response) => {

    const alunos = [

        {
            nome: "Maria Eduarda"
        },

        {
            nome: "luka"
        },

        {
            nome: "Isaac"
        },

        {
            nome: "guilherme"
        },

        {
            nome: "wirer"
        },

        {
            nome: "Emannuele"
        },

        {
            nome: "Dantas"
        },

        {
            nome: "Devedor de Pastel"
        },

        {
            nome: "Feije"
        },


    ];

    response.json(alunos);
});

app.listen(porta, (request, response) => {

    console.log(`Servidor rodando: http://127.0.0.1:${porta}`);

});