import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { createClient } from "redis";
import connectDB from "./config/mongodb.js";
import userRoutes from "./routes/Userroutes.js";
import { connectToRabbitMQ } from "./config/amqplib.js";
import { startSendOtpConsumer } from "./config/consumer.js";
import chatRouter from "./routes/Chatroutes.js";
// Import the app and server from your socket config
import { app, server } from "./config/socket.js";

const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));    

connectDB();

export const redisClient = createClient({
    url: process.env.REDIS_URL,
});

redisClient.connect()
    .then(() => console.log("✅ Connected to Redis"))
    .catch((err) => {
        console.error("Redis connection error:", err);
        process.exit(1);
    });

connectToRabbitMQ();
startSendOtpConsumer();

app.get("/", (req, res) => {
    res.send("User Service is running!");
});



app.use("/api/user", userRoutes);
app.use("/api/chats", chatRouter);

// IMPORTANT: Listen on 'server', not 'app'
server.listen(port, () => {
    console.log(`User Service is listening at http://localhost:${port}`);
});