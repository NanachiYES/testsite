import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Contact form schema for form validation
export const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Имя должно содержать как минимум 2 символа" }),
  phone: z.string().min(6, { message: "Введите корректный номер телефона" }),
  address: z.string().optional(),
  comment: z.string().optional(),
  question: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

// Gallery image schema
export const galleryImageSchema = z.object({
  src: z.string().url(),
  alt: z.string(),
});

export type GalleryImage = z.infer<typeof galleryImageSchema>;

// Gallery schema
export const gallerySchema = z.array(galleryImageSchema);

// Contact form submission schema
export const contactSubmission = sqliteTable("contact_submissions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  address: text("address"),
  comment: text("comment"),
  question: text("question"),
  createdAt: text("created_at").default("CURRENT_TIMESTAMP").notNull(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmission).omit({
  id: true,
  createdAt: true,
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmission.$inferSelect;
