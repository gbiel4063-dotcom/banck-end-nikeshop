import express from "express"
import routercreate from "./routes/productroutes.js"
import routeuser from "./routes/usersroutes.js"
const app = express()

app.use(express.json())

app.use("/product",routercreate)
app.use("/users",routeuser)

export default app