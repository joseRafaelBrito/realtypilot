import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";

interface DashboardMetrics {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  scheduledLeads: number;
  closedLeads: number;
}

export default function DashboardMetrics() {
  const { toast } = useToast();

  const { data: metrics, isLoading } = useQuery<DashboardMetrics>({
    queryKey: ["/api/dashboard/metrics"],
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return false;
      }
      return failureCount < 3;
    },
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl p-6 bg-muted/30 animate-pulse">
            <div className="h-12 bg-muted rounded mb-4" />
            <div className="h-6 bg-muted rounded w-3/4" />
          </div>
        ))}
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Failed to load dashboard metrics</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Total Leads</p>
            <p className="text-3xl font-bold" data-testid="metric-total-leads">{metrics.totalLeads}</p>
          </div>
          <i className="fas fa-users text-2xl text-blue-200" />
        </div>
        <div className="mt-4 text-sm text-blue-100">
          <i className="fas fa-arrow-up mr-1" /> Active pipeline
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm">Closed Deals</p>
            <p className="text-3xl font-bold" data-testid="metric-closed-deals">{metrics.closedLeads}</p>
          </div>
          <i className="fas fa-handshake text-2xl text-green-200" />
        </div>
        <div className="mt-4 text-sm text-green-100">
          <i className="fas fa-arrow-up mr-1" /> This month
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm">New Leads</p>
            <p className="text-3xl font-bold" data-testid="metric-new-leads">{metrics.newLeads}</p>
          </div>
          <i className="fas fa-user-plus text-2xl text-purple-200" />
        </div>
        <div className="mt-4 text-sm text-purple-100">
          <i className="fas fa-arrow-up mr-1" /> Awaiting contact
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm">Scheduled</p>
            <p className="text-3xl font-bold" data-testid="metric-scheduled-leads">{metrics.scheduledLeads}</p>
          </div>
          <i className="fas fa-calendar text-2xl text-orange-200" />
        </div>
        <div className="mt-4 text-sm text-orange-100">
          <i className="fas fa-arrow-up mr-1" /> Upcoming viewings
        </div>
      </div>
    </div>
  );
}
