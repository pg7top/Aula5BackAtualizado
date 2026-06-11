// Importa o Mongoose para trabalhar com MongoDB
import mongoose from 'mongoose'
 
// Define o esquema (estrutura) do usuário no banco de dados
const EsquemaUsuario = new mongoose.Schema(
  {
    // Nome do usuário (obrigatório e sem espaços extras)
    nome: { type: String, required: true, trim: true },
 
    // Email único e salvo em letras minúsculas
    email: { type: String, required: true, unique: true, lowercase: true },
 
    // Senha do usuário (por enquanto em texto)
    senha: { type: String, required: true },
 
    // Data de nascimento
    nascimento: { type: Date, required: true },
  }
)
 
// Cria e exporta o model para acessar a coleção no MongoDB
const usuario = mongoose.model('usuario', EsquemaUsuario)

export default usuario
 