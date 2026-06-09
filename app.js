import express from "express";
import connectDB from "./config/db.js";

import collectionRoutes from "./routes/collection.routes.js";
import booksRoutes from "./routes/books.routes.js";
import logsRoutes from "./routes/logs.routes.js";

const app = express();

app.use(express.json());

await connectDB();

app.use("/collection", collectionRoutes);
app.use("/books", booksRoutes);
app.use("/logs", logsRoutes);

app.listen(3000, () => {
    console.log("Server Running On Port 3000");
});