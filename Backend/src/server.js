import express from "express";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js";
import messageRoute from "./routes/auth.message.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use("/api/auth", authRoute);
app.use("/api/message", messageRoute);
app.listen(PORT, () => console.log(`Server is Running http://localhost:3000`));
