import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// Create contact
router.post("/", async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const contact = await prisma.contact.create({
            data: { name, email, phone },
        });

        res.status(201).json(contact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all contacts
router.get("/", async (req, res) => {
    try {
        const contacts = await prisma.contact.findMany({
            orderBy: { createdAt: "desc" },
        });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get one contact
router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const contact = await prisma.contact.findUnique({ where: { id } });

        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        res.json(contact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update contact
router.put("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, email, phone } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        if (!name?.trim() || !email?.trim() || !phone?.trim()) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const contact = await prisma.contact.update({
            where: { id },
            data: { name, email, phone },
        });

        res.json(contact);
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ message: "Contact not found" });
        }
        res.status(500).json({ message: error.message });
    }
});

// Delete contact
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        await prisma.contact.delete({ where: { id } });

        res.json({ message: "Contact deleted successfully" });
    } catch (error) {
        if (error.code === "P2025") {
            return res.status(404).json({ message: "Contact not found" });
        }
        res.status(500).json({ message: error.message });
    }
});

export default router;