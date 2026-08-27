import express from "express"
const app = express()

import { SERVER_PORT } from "./src/config/credentials.js"
import { SERVER_HOST } from "./src/config/credentials.js"

app.listen(SERVER_PORT, () => {
    console.log("servidor funcionando de forma correcta")
    console.log(SERVER_HOST + SERVER_PORT)
})
