import express from "express";
import cors from "cors";
import contactRoutes from "./src/routes/contactRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/contacts", contactRoutes);

app.get("/", (req, res) => {
    res.send("Contact Saver API is running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});