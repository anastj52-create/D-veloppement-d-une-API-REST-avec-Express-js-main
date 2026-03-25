import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();

// Middleware JSON
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);

// 404 global (si route inconnue)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
