import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage-sqlite";
import path from 'path';
import fs from 'fs';
import { GALLERY_IMAGES } from "@/lib/constants";
import { contactFormSchema } from "@shared/schema-sqlite";
import { ZodError } from "zod";
import { setupAuth } from "./auth-sqlite";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication
  setupAuth(app);
  // API Routes
  
  // Get gallery images (наши работы)
  app.get("/api/gallery", (_req, res) => {
    try {
      let galleryImages: any[] = [];
      
      // Добавляем фотографии из папки "Обновление фото"
      const updatedFolderPath = path.join(process.cwd(), 'Обновление фото');
      if (fs.existsSync(updatedFolderPath)) {
        const updatedFiles = fs.readdirSync(updatedFolderPath);
        const updatedImages = updatedFiles
          .filter(file => file.endsWith('.JPG') || file.endsWith('.jpg'))
          .filter(file => file !== '10.jpg') // Исключаем 10.jpg из примеров работ
          .map((file, index) => ({
            src: `/Обновление фото/${file}`,
            alt: `Наши работы ${index + 1}`
          }));
        galleryImages = [...galleryImages, ...updatedImages];
      }
      
      // Добавляем фотографии из папки "Дополненные фото галереи работ"
      const additionalFolderPath = path.join(process.cwd(), 'Дополненные фото галереи работ');
      if (fs.existsSync(additionalFolderPath)) {
        const additionalFiles = fs.readdirSync(additionalFolderPath);
        const additionalImages = additionalFiles
          .filter(file => file.endsWith('.JPG') || file.endsWith('.jpg'))
          .map((file, index) => ({
            src: `/Дополненные фото галереи работ/${file}`,
            alt: `Наши работы ${galleryImages.length + index + 1}`
          }));
        galleryImages = [...galleryImages, ...additionalImages];
      }
      
      res.json(galleryImages);
    } catch (error) {
      console.error('Error reading gallery images:', error);
      res.json(GALLERY_IMAGES);
    }
  });

  // Get color samples (примеры цветов)
  app.get("/api/color-samples", (_req, res) => {
    try {
      const samplesFolderPath = path.join(process.cwd(), 'ОБРАЗЦЫ ФОТО');
      const files = fs.readdirSync(samplesFolderPath);
      
      const colorSamples = files
        .filter(file => file.endsWith('.JPG') || file.endsWith('.jpg'))
        .map((file, index) => ({
          src: `/ОБРАЗЦЫ ФОТО/${file}`,
          alt: `Образец цвета ${index + 1}`
        }));
      
      res.json(colorSamples);
    } catch (error) {
      console.error('Error reading color samples:', error);
      res.json([]);
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const data = contactFormSchema.parse(req.body);
      
      // Store contact form submission
      const submission = await storage.createContactSubmission({
        name: data.name,
        phone: data.phone,
        address: data.address || "",
        comment: data.comment || "",
        question: data.question || "",
      });
      
      res.status(201).json({ success: true, data: submission });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      
      console.error("Error submitting contact form:", error);
      res.status(500).json({ 
        success: false, 
        message: "An error occurred while processing your request" 
      });
    }
  });

  // Admin route to get all contact submissions
  app.get("/api/admin/submissions", async (req, res) => {
    // Check if user is authenticated
    if (!req.isAuthenticated()) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching submissions:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
