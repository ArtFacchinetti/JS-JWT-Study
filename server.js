import express from 'express'
import 'dotenv/config'
import jwt from 'jsonwebtoken'

const PORT = process.env.PORT

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY

const app = express()
app.use(express.json())

const usersDb = [
    {username: "Arthur", password: "12345", role:"admin"},
    {username: "Felipe", password: "67890", role:"guest"}
]

app.post("/login", (req, res) => {
    const {username, password} = req.body;

    const user = usersDb.find(user => 
        user.username == username &&
        user.password == password
    )

    if(!user) {
        res.status(401).send("Username or password don't match...")
    } else {
            const token = jwt.sign({
                username: user.username,
                role: user.role
            },
            JWT_SECRET_KEY,
            {
                expiresIn: "1m"
            }
        )
            res.status(201).send({message:"Token successfully signed", token:token})
    }
})

app.get("/secretdata", (req, res) => {
    const authHeader = req.headers.authorization;

    const token = authHeader.split(" ")[1];

    const payload = jwt.verify(token, JWT_SECRET_KEY)

    if(!payload){
        res.status(401).send("Token expired or invalid!")
    } else {
        res.status(200).send({message: "You can now access secret data!"})
    }

})

app.get("/secretdata/admin", (req, res) => {
    
})

app.get("/publicdata", (req, res) => {
    res.status(200).send({message: "Public route that anyone can access!"})
})


app.listen(PORT, () => {
    console.log("Servidor rodando na porta: " + PORT)
})