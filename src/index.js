import express from 'express';
import cors from 'cors';
import './conexao.js';
import usuario from './bancodados.js';

const servidor = express();

servidor.use(cors());
servidor.use(express.json());

// Rota para consultar todos os usuários
servidor.get('/', async function(req, res){
    const resultados = await usuario.find();
    res.status(200).json(resultados)
});


// Rota POST para criar um novo usuário
servidor.post("/", async function (req, res) {
  try {
    const novoUsuario = new usuario(req.body)
    const resultado = await novoUsuario.save()
    res.status(201).json(resultado)
  } catch (erro) {
    res.sendStatus(500)
  }
});


//iniciando o servidor
servidor.listen(4000, function(){
    console.log("Servidor rodando na porta 4000");
    console.log("Acesse: http://localhost:4000");
});

