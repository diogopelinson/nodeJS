const express = require("express");

const app = express();

app.get("/teste",(req,res)=>{
    res.send("Perfil!");
})

app.get("/sistema/perfil",(req,res)=>{
    req.send("Bem vindo a pagina de usuario");
})

app.listen(5001,()=>{
    console.log("O servidor rodando na porta http://localhost::5001/teste")
})

