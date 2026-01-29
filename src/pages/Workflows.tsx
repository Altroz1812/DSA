import { useState } from 'react';
import {
  Workflow,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Eye,
  Copy,
  CheckCircle,
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/ui/data-table';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { StageTypeBadge } from '@/components/applications/StageTypeBadge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockWorkflowTemplates } from '@/data/applicationMockData';
import { mockProducts, mockLenders } from '@/data/mockData';
import { WorkflowTemplate, WorkflowStage, APPLICATION_STATUS_CONFIG } from '@/types/application';
import { toast } from 'sonner';

export default function Workflows() {
  const [workflows, setWorkflows] = useState<WorkflowTemplate[]>(mockWorkflowTemplates);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false);
  const [editingWorkflow, setEditingWorkflow] = useState<WorkflowTemplate | null>(null);
  const [viewingWorkflow, setViewingWorkflow] = useState<WorkflowTemplate | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_default: false,
  });

  const getLenderName = (lenderId?: string) => {
    if (!lenderId) return null;
    return mockLenders.find((l) => l.id === lenderId)?.name;
  };

  const getProductName = (productId?: string) => {
    if (!productId) return null;
    return mockProducts.find((p) => p.id === productId)?.name;
  };

  const openCreateDialog = () => {
    setEditingWorkflow(null);
    setFormData({ name: '', description: '', is_default: false });
    setIsDialogOpen(true);
  };

  const openEditDialog = (workflow: WorkflowTemplate) => {
    setEditingWorkflow(workflow);
    setFormData({
      name: workflow.name,
      description: workflow.description,
      is_default: workflow.is_default,
    });
    setIsDialogOpen(true);
  };

  const openViewSheet = (workflow: WorkflowTemplate) => {
    setViewingWorkflow(workflow);
    setIsViewSheetOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.name) {
      toast.error('Please enter a workflow name');
      return;
    }

    if (editingWorkflow) {
      setWorkflows((prev) =>
        prev.map((w) =>
          w.id === editingWorkflow.id ? { ...w, ...formData } : w
        )
      );
      toast.success('Workflow updated successfully');
    } else {
      const newWorkflow: WorkflowTemplate = {
        id: String(Date.now()),
        ...formData,
        stages: mockWorkflowTemplates[0].stages, // Use default stages
        created_at: new Date().toISOString(),
      };
      setWorkflows((prev) => [...prev, newWorkflow]);
      toast.success('Workflow created successfully');
    }
    setIsDialogOpen(false);
  };

  const handleDuplicate = (workflow: WorkflowTemplate) => {
    const newWorkflow: WorkflowTemplate = {
      ...workflow,
      id: String(Date.now()),
      name: `${workflow.name} (Copy)`,
      is_default: false,
      created_at: new Date().toISOString(),
    };
    setWorkflows((prev) => [...prev, newWorkflow]);
    toast.success('Workflow duplicated');
  };

  const handleDelete = (workflow: WorkflowTemplate) => {
    if (workflow.is_default) {
      toast.error('Cannot delete the default workflow');
      return;
    }
    setWorkflows((prev) => prev.filter((w) => w.id !== workflow.id));
    toast.success('Workflow deleted');
  };

  const columns: Column<WorkflowTemplate>[] = [
    {
      key: 'name',
      header: 'Workflow',
      render: (workflow) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Workflow className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-medium text-foreground">{workflow.name}</p>
              {workflow.is_default && (
                <Badge variant="secondary" className="text-xs">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Default
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{workflow.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'scope',
      header: 'Scope',
      render: (workflow) => (
        <div className="text-sm">
          {workflow.lender_id || workflow.product_id ? (
            <div className="space-y-1">
              {getLenderName(workflow.lender_id) && (
                <p className="text-muted-foreground">
                  Lender: <span className="text-foreground">{getLenderName(workflow.lender_id)}</span>
                </p>
              )}
              {getProductName(workflow.product_id) && (
                <p className="text-muted-foreground">
                  Product: <span className="text-foreground">{getProductName(workflow.product_id)}</span>
                </p>
              )}
            </div>
          ) : (
            <span className="text-muted-foreground">All products</span>
          )}
        </div>
      ),
    },
    {
      key: 'stages',
      header: 'Stages',
      render: (workflow) => (
        <Badge variant="outline">{workflow.stages.length} stages</Badge>
      ),
    },
    {
      key: 'created',
      header: 'Created',
      render: (workflow) => (
        <span className="text-muted-foreground">
          {new Date(workflow.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      render: (workflow) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openViewSheet(workflow)}>
              <Eye className="mr-2 h-4 w-4" />
              View Stages
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => openEditDialog(workflow)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleDuplicate(workflow)}>
              <Copy className="mr-2 h-4 w-4" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleDelete(workflow)}
              className="text-destructive"
              disabled={workflow.is_default}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <AppLayout
      title="Workflow Templates"
      actions={
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Create Workflow
        </Button>
      }
    >
      {workflows.length === 0 ? (
        <EmptyState
          icon={Workflow}
          title="No workflow templates"
          description="Create workflow templates to define application processing stages."
          actionLabel="Create Workflow"
          onAction={openCreateDialog}
        />
      ) : (
        <DataTable columns={columns} data={workflows} />
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingWorkflow ? 'Edit Workflow' : 'Create Workflow Template'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter workflow name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Describe this workflow"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="default">Set as Default</Label>
              <Switch
                id="default"
                checked={formData.is_default}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, is_default: checked }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {editingWorkflow ? 'Save Changes' : 'Create Workflow'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Stages Sheet */}
      <Sheet open={isViewSheetOpen} onOpenChange={setIsViewSheetOpen}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>{viewingWorkflow?.name} - Stages</SheetTitle>
          </SheetHeader>
          <ScrollArea className="h-[calc(100vh-100px)] pr-4">
            <div className="mt-6 space-y-4">
              {viewingWorkflow?.stages.map((stage, index) => (
                <StageCard key={stage.id} stage={stage} index={index} />
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </AppLayout>
  );
}

function StageCard({ stage, index }: { stage: WorkflowStage; index: number }) {
  const statusConfig = APPLICATION_STATUS_CONFIG[stage.status];

  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
            {index + 1}
          </div>
          <div>
            <p className="font-medium">{stage.name}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${statusConfig.color}`}>
                {statusConfig.label}
              </span>
              <StageTypeBadge type={stage.type} />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{stage.description}</p>
      {stage.required_actions.length > 0 && (
        <div className="mt-3">
          <p className="text-xs font-medium text-muted-foreground">Required Actions:</p>
          <ul className="mt-1 space-y-1">
            {stage.required_actions.map((action, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                {action}
              </li>
            ))}
          </ul>
        </div>
      )}
      {stage.sla_hours && (
        <p className="mt-2 text-xs text-muted-foreground">SLA: {stage.sla_hours} hours</p>
      )}
    </div>
  );
}
