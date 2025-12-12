import express from "express";
import cors from "cors"
const app = express();
import uploadRouters from "./router/uploadRouter.js"
app.use(cors());

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.send("Hello")
})

app.use('/api/upload', uploadRouters)


export default app;