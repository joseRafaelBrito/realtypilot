import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import LeadTable from "@/components/LeadTable";
import DashboardMetrics from "@/components/DashboardMetrics";

export default function Dashboard() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to log in to access the dashboard. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Agent Dashboard</h1>
              <p className="text-muted-foreground">Manage your leads and track performance in real-time</p>
            </div>
            <div className="flex items-center mt-4 lg:mt-0">
              <img 
                src={(user as any)?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"} 
                alt="Agent profile" 
                className="w-12 h-12 rounded-full mr-3 object-cover"
                data-testid="img-agent-profile"
              />
              <div>
                <div className="font-semibold text-foreground" data-testid="text-agent-name">
                  {(user as any)?.firstName && (user as any)?.lastName ? `${(user as any).firstName} ${(user as any).lastName}` : 'Agent'}
                </div>
                <div className="text-sm text-muted-foreground" data-testid="text-agent-role">Senior Agent</div>
              </div>
            </div>
          </div>

          <DashboardMetrics />
        </div>

        <LeadTable />

        {/* Quick Actions & AI Suggestions */}
        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          {/* AI Property Matching */}
          <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              <i className="fas fa-robot text-primary mr-2" />AI Property Suggestions
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div>
                  <div className="font-medium text-foreground">Michael Chen</div>
                  <div className="text-sm text-muted-foreground">Matched with: Brooklyn Heights Condo</div>
                  <div className="text-xs text-primary font-medium">95% Match Confidence</div>
                </div>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium" data-testid="button-send-match-1">
                  Send Match
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div>
                  <div className="font-medium text-foreground">Emily Rodriguez</div>
                  <div className="text-sm text-muted-foreground">Matched with: 3BR Family Home</div>
                  <div className="text-xs text-primary font-medium">88% Match Confidence</div>
                </div>
                <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-medium" data-testid="button-send-match-2">
                  Send Match
                </button>
              </div>
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              <i className="fas fa-calendar-alt text-primary mr-2" />Upcoming Appointments
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                <div>
                  <div className="font-medium text-foreground">David Thompson</div>
                  <div className="text-sm text-muted-foreground">123 Oak Street, Long Island</div>
                  <div className="text-xs text-primary font-medium">Tomorrow at 2:00 PM</div>
                </div>
                <div className="flex gap-2">
                  <button className="text-primary hover:text-primary/80" title="Edit Appointment" data-testid="button-edit-appointment-1">
                    <i className="fas fa-edit" />
                  </button>
                  <button className="text-blue-600 hover:text-blue-800" title="Send Reminder" data-testid="button-send-reminder-1">
                    <i className="fas fa-bell" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border-l-4 border-accent">
                <div>
                  <div className="font-medium text-foreground">Sarah Williams</div>
                  <div className="text-sm text-muted-foreground">456 Pine Avenue, Manhattan</div>
                  <div className="text-xs text-accent font-medium">Friday at 10:30 AM</div>
                </div>
                <div className="flex gap-2">
                  <button className="text-primary hover:text-primary/80" title="Edit Appointment" data-testid="button-edit-appointment-2">
                    <i className="fas fa-edit" />
                  </button>
                  <button className="text-blue-600 hover:text-blue-800" title="Send Reminder" data-testid="button-send-reminder-2">
                    <i className="fas fa-bell" />
                  </button>
                </div>
              </div>
              
              <button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 py-3 rounded-lg font-medium" data-testid="button-schedule-appointment">
                <i className="fas fa-plus mr-2" />Schedule New Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
