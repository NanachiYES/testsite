import { 
  users, 
  contactSubmission,
  type User, 
  type InsertUser, 
  type ContactSubmission, 
  type InsertContactSubmission 
} from "@shared/schema-sqlite";
import { db } from "./db-sqlite";
import { eq } from "drizzle-orm";
import session from "express-session";
import SQLiteStore from "connect-sqlite3";

const SQLiteSessionStore = SQLiteStore(session);

// Storage interface with all required CRUD methods
export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  sessionStore: session.Store;
}

export class SQLiteStorage implements IStorage {
  sessionStore: session.Store;

  constructor() {
    this.sessionStore = new SQLiteSessionStore({
      db: 'local.db',
      table: 'sessions'
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const [contactForm] = await db
      .insert(contactSubmission)
      .values(submission)
      .returning();
    
    console.log("Contact submission created:", contactForm);
    return contactForm;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return await db.select().from(contactSubmission);
  }
}

export const storage = new SQLiteStorage();
