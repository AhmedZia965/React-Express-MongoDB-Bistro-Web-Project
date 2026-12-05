
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import customerRoutes from "./Routes/customerRoutes.js";
import menuRoutes from "./Routes/menuRoutes.js";
import adminRoutes from "./Routes/adminRoutes.js";
import staffRoutes from "./Routes/staffRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Customer routes
app.use("/signup", customerRoutes);

// Menu routes
app.use("/menu", menuRoutes);

// Admin routes
app.use("/admin", adminRoutes);

// Staff routes
app.use("/staff", staffRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("Connected to MongoDB");
}).catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

export default app;
