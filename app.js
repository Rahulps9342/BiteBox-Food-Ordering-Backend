
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import connectDB from "./config/db.js";
import swaggerSpec from "./swagger/swagger.js";
import userRoute from "./routes/userroute.js";
import foodRoute from "./routes/foodroute.js";
import categoryRoute from "./routes/categoryroute.js";
import cartRoute from "./routes/cartroute.js";
import orderRoutes from "./routes/orderroutes.js";
import getUserOrdersRoutes from "./routes/getuserordersroutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

connectDB();

app.get("/", (req, res) => {
  res.send("Food Ordering Backend Running Successfully");
});

app.use("/api/user", userRoute);
app.use("/api/food", foodRoute);
app.use("/api/category", categoryRoute);
app.use("/api/cart", cartRoute);
app.use("/api/order", orderRoutes);
app.use("/userOrders", getUserOrdersRoutes);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

const PORT = process.env.PORT || 5555;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger URL: http://localhost:${PORT}/api-docs`);
});
