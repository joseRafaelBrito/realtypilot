import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Lead } from "@shared/schema";

export default function LeadTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: leads = [], isLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads", { search: searchTerm, status: statusFilter }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (statusFilter) params.append("status", statusFilter);
      
      const response = await fetch(`/api/leads?${params}`, {
        credentials: "include",
      });
      
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      
      return response.json();
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ leadId, status }: { leadId: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/leads/${leadId}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/metrics"] });
      toast({
        title: "Status updated",
        description: "Lead status has been successfully updated.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Update failed",
        description: "Failed to update lead status. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleStatusChange = (leadId: string, newStatus: string) => {
    updateStatusMutation.mutate({ leadId, status: newStatus });
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'new': return 'lead-status-new';
      case 'contacted': return 'lead-status-contacted';
      case 'scheduled': return 'lead-status-scheduled';
      case 'closed': return 'lead-status-closed';
      default: return 'lead-status-new';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-xl font-semibold text-foreground mb-4 sm:mb-0">Recent Leads</h3>
          <div className="flex gap-3">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4"
                data-testid="input-search-leads"
              />
              <i className="fas fa-search absolute left-3 top-3 text-muted-foreground" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter} data-testid="select-status-filter">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto" />
            <p className="text-muted-foreground mt-4">Loading leads...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="p-8 text-center">
            <i className="fas fa-inbox text-4xl text-muted-foreground mb-4" />
            <p className="text-foreground font-semibold">No leads found</p>
            <p className="text-muted-foreground">
              {searchTerm || statusFilter ? "Try adjusting your search criteria." : "New leads will appear here once submitted."}
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Lead Info
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Property Interest
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Budget
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-muted/30 transition-colors" data-testid={`row-lead-${lead.id}`}>
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-foreground" data-testid={`text-lead-name-${lead.id}`}>
                        {lead.name}
                      </div>
                      <div className="text-sm text-muted-foreground" data-testid={`text-lead-time-${lead.id}`}>
                        {formatTimeAgo(lead.createdAt!.toString())}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-foreground" data-testid={`text-lead-email-${lead.id}`}>{lead.email}</div>
                      <div className="text-muted-foreground" data-testid={`text-lead-phone-${lead.id}`}>{lead.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="text-foreground" data-testid={`text-lead-property-type-${lead.id}`}>
                        {lead.propertyType === "buy" ? "Buy" : "Rent"} - Property
                      </div>
                      <div className="text-muted-foreground" data-testid={`text-lead-location-${lead.id}`}>
                        {lead.location || "Not specified"}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground" data-testid={`text-lead-budget-${lead.id}`}>
                    {lead.budget || "Not specified"}
                  </td>
                  <td className="px-6 py-4">
                    <Select 
                      value={lead.status} 
                      onValueChange={(value) => handleStatusChange(lead.id, value)}
                      disabled={updateStatusMutation.isPending}
                      data-testid={`select-lead-status-${lead.id}`}
                    >
                      <SelectTrigger className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusClass(lead.status)}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="contacted">Contacted</SelectItem>
                        <SelectItem value="scheduled">Scheduled</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button 
                        className="text-primary hover:text-primary/80" 
                        title="Call Lead"
                        data-testid={`button-call-${lead.id}`}
                      >
                        <i className="fas fa-phone" />
                      </button>
                      <button 
                        className="text-blue-600 hover:text-blue-800" 
                        title="Send Email"
                        data-testid={`button-email-${lead.id}`}
                      >
                        <i className="fas fa-envelope" />
                      </button>
                      <button 
                        className="text-purple-600 hover:text-purple-800" 
                        title="Schedule Meeting"
                        data-testid={`button-schedule-${lead.id}`}
                      >
                        <i className="fas fa-calendar-plus" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {!isLoading && leads.length > 0 && (
        <div className="p-6 bg-muted/20 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground" data-testid="text-leads-count">
              Showing {leads.length} lead{leads.length !== 1 ? 's' : ''}
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-border rounded-md text-sm hover:bg-muted/50" data-testid="button-previous-page">
                Previous
              </button>
              <button className="px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90" data-testid="button-page-1">
                1
              </button>
              <button className="px-3 py-1 border border-border rounded-md text-sm hover:bg-muted/50" data-testid="button-next-page">
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
