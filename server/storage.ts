import {
  users,
  leads,
  properties,
  type User,
  type UpsertUser,
  type Lead,
  type InsertLead,
  type Property,
  type InsertProperty,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, ilike } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Lead operations
  createLead(lead: InsertLead): Promise<Lead>;
  getLeads(agentId?: string): Promise<Lead[]>;
  updateLeadStatus(leadId: string, status: string): Promise<Lead | undefined>;
  searchLeads(searchTerm: string, statusFilter?: string, agentId?: string): Promise<Lead[]>;
  
  // Property operations
  getProperties(): Promise<Property[]>;
  getFeaturedProperties(): Promise<Property[]>;
  createProperty(property: InsertProperty): Promise<Property>;
  
  // Dashboard metrics
  getLeadMetrics(agentId?: string): Promise<{
    totalLeads: number;
    newLeads: number;
    contactedLeads: number;
    scheduledLeads: number;
    closedLeads: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Lead operations
  async createLead(lead: InsertLead): Promise<Lead> {
    const [newLead] = await db
      .insert(leads)
      .values(lead)
      .returning();
    return newLead;
  }

  async getLeads(agentId?: string): Promise<Lead[]> {
    if (agentId) {
      return await db.select().from(leads)
        .where(eq(leads.assignedAgentId, agentId))
        .orderBy(desc(leads.createdAt));
    }
    
    return await db.select().from(leads).orderBy(desc(leads.createdAt));
  }

  async updateLeadStatus(leadId: string, status: string): Promise<Lead | undefined> {
    const [updatedLead] = await db
      .update(leads)
      .set({ 
        status, 
        updatedAt: new Date() 
      })
      .where(eq(leads.id, leadId))
      .returning();
    return updatedLead;
  }

  async searchLeads(searchTerm: string, statusFilter?: string, agentId?: string): Promise<Lead[]> {
    let conditions = [];
    
    if (searchTerm) {
      conditions.push(
        ilike(leads.name, `%${searchTerm}%`)
      );
    }
    
    if (statusFilter) {
      conditions.push(eq(leads.status, statusFilter));
    }
    
    if (agentId) {
      conditions.push(eq(leads.assignedAgentId, agentId));
    }
    
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    
    return await db
      .select()
      .from(leads)
      .where(whereClause)
      .orderBy(desc(leads.createdAt));
  }

  // Property operations
  async getProperties(): Promise<Property[]> {
    return await db.select().from(properties).orderBy(desc(properties.createdAt));
  }

  async getFeaturedProperties(): Promise<Property[]> {
    return await db
      .select()
      .from(properties)
      .where(eq(properties.featured, true))
      .orderBy(desc(properties.createdAt))
      .limit(6);
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [newProperty] = await db
      .insert(properties)
      .values(property)
      .returning();
    return newProperty;
  }

  // Dashboard metrics
  async getLeadMetrics(agentId?: string): Promise<{
    totalLeads: number;
    newLeads: number;
    contactedLeads: number;
    scheduledLeads: number;
    closedLeads: number;
  }> {
    let allLeads;
    
    if (agentId) {
      allLeads = await db.select().from(leads)
        .where(eq(leads.assignedAgentId, agentId));
    } else {
      allLeads = await db.select().from(leads);
    }
    
    return {
      totalLeads: allLeads.length,
      newLeads: allLeads.filter(lead => lead.status === 'new').length,
      contactedLeads: allLeads.filter(lead => lead.status === 'contacted').length,
      scheduledLeads: allLeads.filter(lead => lead.status === 'scheduled').length,
      closedLeads: allLeads.filter(lead => lead.status === 'closed').length,
    };
  }
}

export const storage = new DatabaseStorage();
