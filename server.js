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

function searchUser(username, password) {
    const user = usersDb.find(user => 
        user.username == username &&
        user.password == password
    )
    return user
}

function authorizationMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(400).send({status:'400', message:"Request missing auth headers"})
    }

    const token = authHeader.split(" ")[1];

    const payload = jwt.verify(token, JWT_SECRET_KEY);

    req.user = payload

    next()
}

function authorizeRole(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
        return res.status(403).send({status:'403', message:"Role " + req.user.role + " can not access this route!!"})
        }

        next();
    };
}

app.post("/login", (req, res) => {
    const {username, password} = req.body;

    if(!username || !password){
        res.status(400).send({status:'400', message:"Request do not contains 'username' or 'password'"})
    }

    const user = searchUser(username, password)

    if(!user) {
        res.status(401).send("Username or password don't match...")
    }

    try {
        const token = jwt.sign({
            username: user.username,
            role: user.role
        },
        JWT_SECRET_KEY,
        {
            expiresIn: "5m"
        }
        )
            
        res.status(201).send({satatus: "201", message:"Token successfully signed", token:token})

    } catch (err) {
        res.status(500).send({status:'500', message:"Internal server error"});
        console.log(err)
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

app.get("/secretdata/admin", authorizationMiddleware, authorizeRole("admin"),(req, res) => {
    const authHeader = req.headers.authorization;

    const token = authHeader.split(" ")[1];

    const payload = jwt.verify(token, JWT_SECRET_KEY)

    if(!payload){
        res.status(401).send("Token expired or invalid!")
    } else {
        res.status(200).send({message: "You can now access ADMIN ONLY DATA!"})
    }
})

app.get("/publicdata", (req, res) => {
    res.status(200).send({message: "Public route that anyone can access!"})
})


app.listen(PORT, () => {
    console.log("Servidor rodando na porta: " + PORT)
})