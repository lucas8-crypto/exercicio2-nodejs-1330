const express = require("express");
const app = express.Router();
app.use(express.json())
let funcionarios = require("../repository/bdFuncionarios.json")

app.get("/", (req, res) => {
    res.send("Bem-vindo à API funcionários")
})

app.get("/funcionarios", (req, res) => {
    res.json(funcionarios)
})

app.get("/funcionarios/:id", (req, res) => {
    const id = req.params.id;
    const objetoFuncionario = funcionarios.find(item => item.id == id)

    if(!objetoFuncionario){
        res.status(404).json({erro: `Funcionário com id ${id} não encontrado`})
    }
    res.status(200).json(objetoFuncionario)
})

app.post("/funcionarios", (req, res) => {
    let {id, funcao, cpf} = req.body
    let objetoFuncionario = {id: funcionarios.length + 1, funcao, cpf}

    if(!funcao || !cpf){
        return res.status(400).json({erro: "Campos 'funcao' e 'cpf' são obrigatórios"})
    }
    if(funcao = "" || cpf == ""){
        return res.status(400).json({erro: "Campos 'funcao' e 'cpf' não podem ser vazios"})
    }
    funcionarios.push(objetoFuncionario)
    res.status(201).json({resposta: "Usuário inserido com sucesso!"})
})

app.put("/funcionarios/:id", (req, res) => {
    let obj = funcionarios.find(item => item.id == req.params.id)
    if (obj) {
        const {funcao, cpf} = req.body
        obj.funcao = funcao
        obj.cpf = cpf
        res.status(200).json({resposta: "Usuário atualizado com sucesso!"})
    } else {
        res.status(404).json({resposta: "Usuário não encontrado!"})
    }
})

app.delete("/funcionarios/:id", (req, res) => {
    let obj = funcionarios.find((item) => item.id == req.params.id)

    if(!obj){
        return res.status(404).json({ message: 'Usuário não encontrado' });
    }

    funcionarios = funcionarios.filter(u => u.id != req.params.id);
    res.status(200).json({ message: 'Usuário excluído' });
  });

module.exports = app