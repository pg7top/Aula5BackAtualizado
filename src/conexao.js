import mongoose from 'mongoose'

import dns from "dns"

dns.setDefaultResultOrder("ipv4first")

dns.setServers(["8.8.8.8", "8.8.4.4"])
 

const endereco = 
    "mongodb://alunossupergeeksjoinville_db:Alunos123@ac-7bhgslr-shard-00-00.rx2iqjx.mongodb.net:27017,ac-7bhgslr-shard-00-01.rx2iqjx.mongodb.net:27017,ac-7bhgslr-shard-00-02.rx2iqjx.mongodb.net:27017/?ssl=true&replicaSet=atlas-uzi7mn-shard-0&authSource=admin&appName=Cluster0"

await mongoose.connect(endereco)

console.log('conectado!!!')

mongoose.Promise = global.Promise

