import express from "express"
import routercreate from "./routes/productroutes.js"

const app = express()

app.use(express.json())

app.use("/product",routercreate)

export default app