import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import express from "express";
import { connectToDatabase } from "./src/DB/dbConnection.js";
import { customerRouter } from "./src/routes/CustomerRoutes.js";
import { foodRouter } from "./src/routes/FoodRoutes.js";
import { reviewRouter } from "./src/routes/ReviewRoutes.js";
import { orderRouter } from "./src/routes/OrderRoutes.js";
import { counterRoutes } from "./src/routes/DashboardRoutes.js";
import { paymentRouter } from "./src/routes/PaymentRoutes.js";
import cors from "cors";

let Server = express();

const allowedOrigins = [
    "https://food-kart-murex.vercel.app",
    "https://food-kart-admin.vercel.app"
];

Server.use(bodyParser.json());

Server.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

// connectToDatabase();

Server.use("/api", customerRouter);
Server.use("/api", foodRouter);
Server.use("/api", reviewRouter);
Server.use("/api", orderRouter);
Server.use("/api", counterRoutes);
Server.use("/api", paymentRouter);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Server.use("/Uploadimages", express.static("Uploadimages"));
Server.use(
  "/Uploadimages",
  express.static(path.join(__dirname, "Uploadimages"))
);

// Server.listen(5000, () => {
//   console.log("Server Started");
// });

const startServer = async () => {
    try {
        await connectToDatabase();

        const PORT = process.env.PORT || 5000;

        Server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();

Server.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Food Kart Server is running"
    });
});
