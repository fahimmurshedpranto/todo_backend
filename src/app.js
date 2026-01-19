import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors"
import router from "./route/api.js";

const app = express();

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))

app.use('/api/v1', router)

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to TODO Backend"
    })
})

app.use((err, req, res, next) => {
    res.status(500).json({
        success: false,
        message: "Something Went Wrong!!",
        err,
    })
})

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found"
    })
})

export default app;
