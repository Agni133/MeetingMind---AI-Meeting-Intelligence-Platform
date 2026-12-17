import express from "express";
import "dotenv/config";

import cors from "cors";
import { clerkMiddleware, getAuth } from "@clerk/express";


const app = express();

app.use(cors());
app.use(clerkMiddleware());

app.use(express.json());


app.get('/health', (req, res) =>

    res.status(200).json('ok')
)

app.listen(8080, () => {
    console.log("backend is running on 8080 port");
})

