import { useState } from 'react';
import { Building2, Plus, MoreHorizontal, Pencil, Trash2, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Lender, LENDER_TYPES } from '@/types/database';
import { useLenders, useCreateLender, useUpdateLender, useDeleteLender } from '@/hooks/use-lenders';
import { toast } from 'sonner';

export default function Lenders() {
  const { data: lenders = [], isLoading } = useLenders();
  const createLender = useCreateLender();
  const updateLender = useUpdateLender();
  const deleteLender = useDeleteLender();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLender, setEditingLender] = useState<Lender | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    lender_type: '',
    is_active: true,
  });

  const openCreateDialog = () => {
    setEditingLender(null);
    setFormData({ name: '', code: '', lender_type: '', is_active: true });
    setIsDialogOpen(true);
  };

  const openEditDialog = (lender: Lender) => {
    setEditingLender(lender);
    setFormData({
      name: lender.name,
      code: lender.code,
      lender_type: lender.lender_type,
      is_active: lender.is_active,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.code || !formData.lender_type) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingLender) {
        await updateLender.mutateAsync({
          id: editingLender.id,
          ...formData,
        });
      } else {
        await createLender.mutateAsync(formData);
      }
      setIsDialogOpen(false);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const handleDelete = async (lender: Lender) => {
    try {
      await deleteLender.mutateAsync(lender.id);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const getLenderTypeLabel = (type: string) => {
    return LENDER_TYPES.find((t) => t.value === type)?.label || type;
  };

  const columns: Column<Lender>[] = [
    {
      key: 'name',
      header: 'Lender',
      render: (lender) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">{lender.name}</p>
            <p className="text-sm text-muted-foreground">{lender.code}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (lender) => (
        <Badge variant="secondary">{getLenderTypeLabel(lender.lender_type)}</Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (lender) => <StatusBadge active={lender.is_active} />,
    },
    {
      key: 'created',
      header: 'Created',
      render: (lender) => (
        <span className="text-muted-foreground">
          {new Date(lender.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      render: (lender) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditDialog(lender)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleDelete(lender)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  if (isLoading) {
    return (
      <AppLayout title="Lenders">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Lenders"
      actions={
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Lender
        </Button>
      }
    >
      {lenders.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No lenders yet"
          description="Get started by adding your first lender to the platform."
          actionLabel="Add Lender"
          onAction={openCreateDialog}
        />
      ) : (
        <DataTable columns={columns} data={lenders} />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingLender ? 'Edit Lender' : 'Add New Lender'}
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
                placeholder="Enter lender name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Code *</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    code: e.target.value.toUpperCase(),
                  }))
                }
                placeholder="e.g., HDFC"
              />
            </div>
            <div className="space-y-2">
              <Label>Type *</Label>
              <Select
                value={formData.lender_type}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, lender_type: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {LENDER_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="active">Active</Label>
              <Switch
                id="active"
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, is_active: checked }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={createLender.isPending || updateLender.isPending}
            >
              {(createLender.isPending || updateLender.isPending) && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {editingLender ? 'Save Changes' : 'Create Lender'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
