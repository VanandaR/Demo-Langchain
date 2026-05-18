import { Router } from "express";
import { z } from "zod";
import { askChatbot } from "../services/chat.services";

export const chatRouter = Router();

const chatRequestSchema = z.object({
    message: z.string().min(1, "Message is required")
});

chatRouter.post("/", async (req, res) => {
    try {
        const { message } = chatRequestSchema.parse(req.body);
        const response = await askChatbot(message);
        res.json({
            question: message,
            answer: response
        });
    } catch (error) {
        console.error("Error in /ask route:", error);
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error });
        }
        res.status(500).json({ error: "Internal Server Error" });
    }
});