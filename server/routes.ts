import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertLeadSchema, updateLeadStatusSchema } from "@shared/schema";
import { sendEmail, generateWelcomeEmail, generateAgentNotificationEmail } from "./emailService";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Lead routes
  app.post('/api/leads', async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      
      // Send welcome email to lead
      try {
        await sendEmail({
          to: lead.email,
          subject: "Welcome to PropFlow - Your Property Search Begins!",
          html: generateWelcomeEmail(lead.name, lead.propertyType),
        });
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
      }
      
      // Send notification to agents (for demo, we'll send to all agents)
      try {
        await sendEmail({
          to: process.env.AGENT_EMAIL || 'agent@propflow.com',
          subject: `New Lead Alert: ${lead.name}`,
          html: generateAgentNotificationEmail(
            lead.name,
            lead.email,
            lead.propertyType,
            lead.budget || '',
            lead.location || ''
          ),
        });
      } catch (emailError) {
        console.error('Failed to send agent notification:', emailError);
      }
      
      res.json(lead);
    } catch (error) {
      console.error('Error creating lead:', error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to create lead" });
    }
  });

  app.get('/api/leads', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const { search, status } = req.query;
      
      let leads;
      if (search || status) {
        leads = await storage.searchLeads(
          search as string || '',
          status as string,
          userId
        );
      } else {
        leads = await storage.getLeads(userId);
      }
      
      res.json(leads);
    } catch (error) {
      console.error('Error fetching leads:', error);
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.patch('/api/leads/:id/status', isAuthenticated, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateLeadStatusSchema.parse(req.body);
      
      const updatedLead = await storage.updateLeadStatus(id, validatedData.status);
      
      if (!updatedLead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      
      res.json(updatedLead);
    } catch (error) {
      console.error('Error updating lead status:', error);
      res.status(400).json({ message: error instanceof Error ? error.message : "Failed to update lead status" });
    }
  });

  // Property routes
  app.get('/api/properties', async (req, res) => {
    try {
      const properties = await storage.getProperties();
      res.json(properties);
    } catch (error) {
      console.error('Error fetching properties:', error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get('/api/properties/featured', async (req, res) => {
    try {
      const properties = await storage.getFeaturedProperties();
      res.json(properties);
    } catch (error) {
      console.error('Error fetching featured properties:', error);
      res.status(500).json({ message: "Failed to fetch featured properties" });
    }
  });

  // Dashboard metrics
  app.get('/api/dashboard/metrics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const metrics = await storage.getLeadMetrics(userId);
      res.json(metrics);
    } catch (error) {
      console.error('Error fetching dashboard metrics:', error);
      res.status(500).json({ message: "Failed to fetch dashboard metrics" });
    }
  });

  // Initialize sample data
  app.post('/api/init-sample-data', async (req, res) => {
    try {
      // Create sample properties
      const sampleProperties = [
        {
          title: "Luxury Downtown Condo",
          description: "Modern luxury apartment with stunning city views",
          price: 875000,
          propertyType: "buy",
          bedrooms: 3,
          bathrooms: 2,
          sqft: 1800,
          location: "Manhattan, New York",
          imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          featured: true,
        },
        {
          title: "Suburban Family Home",
          description: "Spacious family home with beautiful garden",
          price: 3200,
          propertyType: "rent",
          bedrooms: 4,
          bathrooms: 3,
          sqft: 2500,
          location: "Westchester, NY",
          imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          featured: true,
        },
        {
          title: "Premium Penthouse",
          description: "Exclusive penthouse with panoramic views",
          price: 1250000,
          propertyType: "buy",
          bedrooms: 2,
          bathrooms: 2,
          sqft: 1600,
          location: "Upper East Side, NY",
          imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          featured: true,
        },
      ];

      for (const property of sampleProperties) {
        await storage.createProperty(property);
      }

      res.json({ message: "Sample data initialized successfully" });
    } catch (error) {
      console.error('Error initializing sample data:', error);
      res.status(500).json({ message: "Failed to initialize sample data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
