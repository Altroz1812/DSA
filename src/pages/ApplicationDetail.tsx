import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  AlertCircle,
  User,
  Mail,
  Phone,
  Building2,
  Package,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ApplicationStatusBadge } from '@/components/applications/ApplicationStatusBadge';
import { WorkflowProgress } from '@/components/applications/WorkflowProgress';
import { StageTypeBadge } from '@/components/applications/StageTypeBadge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  mockApplications,
  mockApplicationActivities,
  defaultWorkflowStages,
} from '@/data/applicationMockData';
import { mockProducts, mockLenders } from '@/data/mockData';
import { Application, ApplicationActivity, ApplicationStatus, APPLICATION_STATUS_CONFIG } from '@/types/application';
import { toast } from 'sonner';

export default function ApplicationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | undefined>(
    mockApplications.find((a) => a.id === id)
  );
  const [activities, setActivities] = useState<ApplicationActivity[]>(
    mockApplicationActivities.filter((a) => a.application_id === id)
  );
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [statusChangeData, setStatusChangeData] = useState({
    newStatus: '' as ApplicationStatus | '',
    notes: '',
  });

  if (!application) {
    return (
      <AppLayout title="Application Not Found">
        <div className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg text-muted-foreground">Application not found</p>
          <Button onClick={() => navigate('/applications')} className="mt-4">
            Back to Applications
          </Button>
        </div>
      </AppLayout>
    );
  }

  const getProductName = (productId: string) =>
    mockProducts.find((p) => p.id === productId)?.name || 'Unknown';

  const getLenderName = (lenderId: string) =>
    mockLenders.find((l) => l.id === lenderId)?.name || 'Unknown';

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const currentStage = defaultWorkflowStages.find(
    (s) => s.status === application.status
  );

  const getNextStatuses = (): ApplicationStatus[] => {
    if (!currentStage) return [];
    const nextStageIds = currentStage.next_stages;
    return defaultWorkflowStages
      .filter((s) => nextStageIds.includes(s.id))
      .map((s) => s.status);
  };

  const handleStatusChange = () => {
    if (!statusChangeData.newStatus) {
      toast.error('Please select a status');
      return;
    }

    const newActivity: ApplicationActivity = {
      id: String(Date.now()),
      application_id: application.id,
      action: 'Status changed',
      from_status: application.status,
      to_status: statusChangeData.newStatus,
      performed_by: 'current-user',
      performed_by_name: 'You',
      notes: statusChangeData.notes || undefined,
      created_at: new Date().toISOString(),
    };

    setApplication((prev) =>
      prev
        ? {
            ...prev,
            status: statusChangeData.newStatus as ApplicationStatus,
            updated_at: new Date().toISOString(),
          }
        : undefined
    );
    setActivities((prev) => [newActivity, ...prev]);
    toast.success(`Status updated to ${APPLICATION_STATUS_CONFIG[statusChangeData.newStatus].label}`);
    setIsStatusDialogOpen(false);
    setStatusChangeData({ newStatus: '', notes: '' });
  };

  const canChangeStatus = !['disbursed', 'rejected'].includes(application.status);

  return (
    <AppLayout
      title={application.application_number}
      actions={
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/applications')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          {canChangeStatus && (
            <Button onClick={() => setIsStatusDialogOpen(true)}>
              <ArrowRight className="mr-2 h-4 w-4" />
              Move to Next Stage
            </Button>
          )}
        </div>
      }
    >
      <div className="space-y-6">
        {/* Workflow Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Workflow Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <WorkflowProgress
              stages={defaultWorkflowStages}
              currentStatus={application.status}
            />
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="details">
              <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="activity">Activity ({activities.length})</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="mt-4 space-y-4">
                {/* Applicant Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Applicant Information</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <User className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Name</p>
                        <p className="font-medium">{application.applicant_name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium">{application.applicant_email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium">{application.applicant_phone}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Loan Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Loan Details</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <Package className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Product</p>
                        <p className="font-medium">{getProductName(application.product_id)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Lender</p>
                        <p className="font-medium">{getLenderName(application.lender_id)}</p>
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-sm text-muted-foreground">Loan Amount</p>
                      <p className="text-2xl font-bold text-primary">
                        {formatCurrency(application.loan_amount)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="mt-4">
                <Card>
                  <CardContent className="p-0">
                    <div className="divide-y">
                      {activities.length === 0 ? (
                        <div className="p-6 text-center text-muted-foreground">
                          No activity recorded yet
                        </div>
                      ) : (
                        activities.map((activity) => (
                          <div key={activity.id} className="flex gap-4 p-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                              {activity.to_status === 'approved' ? (
                                <CheckCircle className="h-4 w-4 text-success" />
                              ) : activity.to_status === 'rejected' ? (
                                <XCircle className="h-4 w-4 text-destructive" />
                              ) : (
                                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">{activity.action}</p>
                                <span className="text-xs text-muted-foreground">
                                  {new Date(activity.created_at).toLocaleString()}
                                </span>
                              </div>
                              {activity.from_status && activity.to_status && (
                                <div className="flex items-center gap-2 text-sm">
                                  <ApplicationStatusBadge status={activity.from_status} />
                                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                                  <ApplicationStatusBadge status={activity.to_status} />
                                </div>
                              )}
                              <p className="text-sm text-muted-foreground">
                                by {activity.performed_by_name}
                              </p>
                              {activity.notes && (
                                <p className="text-sm text-muted-foreground italic">
                                  "{activity.notes}"
                                </p>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="mt-4">
                <Card>
                  <CardContent className="py-8 text-center text-muted-foreground">
                    Document management coming soon
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Status Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Current Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ApplicationStatusBadge status={application.status} className="text-sm" />
                {currentStage && (
                  <>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">{currentStage.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {currentStage.description}
                      </p>
                      <StageTypeBadge type={currentStage.type} />
                    </div>
                    {currentStage.sla_hours && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        SLA: {currentStage.sla_hours} hours
                      </div>
                    )}
                    {currentStage.required_actions.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium">Required Actions:</p>
                        <ul className="space-y-1">
                          {currentStage.required_actions.map((action, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>

            {/* Assignment Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Assignment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Assigned To</p>
                  <p className="font-medium">
                    {application.assigned_to_name || 'Unassigned'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Agent</p>
                  <p className="font-medium">{application.agent_name}</p>
                </div>
              </CardContent>
            </Card>

            {/* Timeline Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Created</p>
                    <p className="text-sm">{new Date(application.created_at).toLocaleString()}</p>
                  </div>
                </div>
                {application.submitted_at && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Submitted</p>
                      <p className="text-sm">{new Date(application.submitted_at).toLocaleString()}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                    <p className="text-sm">{new Date(application.updated_at).toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Status Change Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Move to Next Stage</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Current Status</Label>
              <ApplicationStatusBadge status={application.status} />
            </div>
            <div className="space-y-2">
              <Label>New Status *</Label>
              <Select
                value={statusChangeData.newStatus}
                onValueChange={(v) =>
                  setStatusChangeData((prev) => ({ ...prev, newStatus: v as ApplicationStatus }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select next status" />
                </SelectTrigger>
                <SelectContent>
                  {getNextStatuses().map((status) => (
                    <SelectItem key={status} value={status}>
                      {APPLICATION_STATUS_CONFIG[status].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Notes (optional)</Label>
              <Textarea
                value={statusChangeData.notes}
                onChange={(e) =>
                  setStatusChangeData((prev) => ({ ...prev, notes: e.target.value }))
                }
                placeholder="Add any notes about this status change..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsStatusDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleStatusChange}>Update Status</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
