const express = require("express")

const port = 4000

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.end("Home page loaded")
})

app.get("/users", (req, res) => {
    res.end("Users Fetched")
})

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`)
})