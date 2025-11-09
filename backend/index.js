import express from 'express';
import mongoose from 'mongoose';
import addTodo from "./src/routes/todoRoute.js"
import auth from "./src/routes/userRoute.js"
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/v1/", addTodo);
app.use("/api/v1", auth);


app.get("/", (req, res) => {
    res.send("Hello World");
})

const mongoDb = () => {
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB", error);
    }
}

mongoDb();
app.listen(PORT, '0.0.0.0', () => {
    console.log("server running on port 3000");
})