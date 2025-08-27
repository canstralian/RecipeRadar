import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { claudeService } from "./services/claude";
import { insertChatSessionSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Mock user for demo purposes - in production, implement proper authentication
  const DEMO_USER_ID = "demo-user";

  // Get chat sessions for user
  app.get("/api/sessions", async (req, res) => {
    try {
      const sessions = await storage.getChatSessions(DEMO_USER_ID);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      res.status(500).json({ error: "Failed to fetch chat sessions" });
    }
  });

  // Create new chat session
  app.post("/api/sessions", async (req, res) => {
    try {
      const { title } = req.body;
      
      if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: "Title is required" });
      }

      const sessionData = insertChatSessionSchema.parse({
        userId: DEMO_USER_ID,
        title: title.trim()
      });

      const session = await storage.createChatSession(sessionData);
      res.status(201).json(session);
    } catch (error) {
      console.error("Error creating session:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid session data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create chat session" });
    }
  });

  // Get messages for a session
  app.get("/api/sessions/:sessionId/messages", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      // Verify session exists
      const session = await storage.getChatSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const messages = await storage.getMessages(sessionId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Send message and get Claude response
  app.post("/api/sessions/:sessionId/messages", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { content } = req.body;

      if (!content || typeof content !== 'string') {
        return res.status(400).json({ error: "Message content is required" });
      }

      // Verify session exists
      const session = await storage.getChatSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      // Validate input for security
      const validation = await claudeService.validateInput(content);
      if (!validation.isValid) {
        return res.status(400).json({ error: validation.reason });
      }

      // Save user message
      const userMessageData = insertMessageSchema.parse({
        sessionId,
        role: "user" as const,
        content: content.trim()
      });

      const userMessage = await storage.createMessage(userMessageData);

      // Get conversation history for context
      const allMessages = await storage.getMessages(sessionId);
      const conversationHistory = allMessages.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      }));

      // Generate Claude response
      const claudeResponse = await claudeService.generateResponse(conversationHistory);

      // Save Claude response
      const assistantMessageData = insertMessageSchema.parse({
        sessionId,
        role: "assistant" as const,
        content: claudeResponse
      });

      const assistantMessage = await storage.createMessage(assistantMessageData);

      // Update session timestamp
      await storage.updateChatSession(sessionId, { updatedAt: new Date() });

      res.json({
        userMessage,
        assistantMessage
      });
    } catch (error) {
      console.error("Error processing message:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid message data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Update session title
  app.patch("/api/sessions/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { title } = req.body;

      if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: "Title is required" });
      }

      const updatedSession = await storage.updateChatSession(sessionId, {
        title: title.trim()
      });

      if (!updatedSession) {
        return res.status(404).json({ error: "Session not found" });
      }

      res.json(updatedSession);
    } catch (error) {
      console.error("Error updating session:", error);
      res.status(500).json({ error: "Failed to update session" });
    }
  });

  // Delete session
  app.delete("/api/sessions/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      const deleted = await storage.deleteChatSession(sessionId);
      if (!deleted) {
        return res.status(404).json({ error: "Session not found" });
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting session:", error);
      res.status(500).json({ error: "Failed to delete session" });
    }
  });

  // Clear session messages
  app.delete("/api/sessions/:sessionId/messages", async (req, res) => {
    try {
      const { sessionId } = req.params;
      
      // Verify session exists
      const session = await storage.getChatSession(sessionId);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      await storage.deleteMessages(sessionId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing messages:", error);
      res.status(500).json({ error: "Failed to clear messages" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
