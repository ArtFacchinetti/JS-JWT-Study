import express from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'

const PORT = process.env.PORT

const app = express()
app.use(express.json())

const usersDb = [
    {username: "Arthur", password: "12345", role:"admin"},
    {username: "Felipe", password: "67890", role:"guest"}
]

app.post("/login", (req, res) => {

})

app.get("/secretdata", (req, res) => {
    
})

app.get("/secretdata/admin", (req, res) => {
    
})

app.get("/publicdata", (req, res) => {
    res.status(200).send({message: "Public route that anyone can access!"})
})


app.listen(PORT, () => {
    console.log("Servidor rodando na porta: " + PORT)
})