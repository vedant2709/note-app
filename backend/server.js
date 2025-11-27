import "dotenv/config";
import express from "express";
import { connectDB } from "./database/db.js";
import userRoute from "./routes/userRoute.js";

const app = express();
connectDB();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/api/v1/user", userRoute);

app.listen(PORT, () => {
  console.log(`Server is listening at PORT  ${PORT}`);
});
