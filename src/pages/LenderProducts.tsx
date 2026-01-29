import { useState } from 'react';
import { Package, Plus, MoreHorizontal, Pencil, Trash2, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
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
import { LenderProduct } from '@/types/database';
import { useLenderProducts, useCreateLenderProduct, useUpdateLenderProduct, useDeleteLenderProduct } from '@/hooks/use-lender-products';
import { useLenders } from '@/hooks/use-lenders';
import { toast } from 'sonner';

export default function LenderProducts() {
  const { data: products = [], isLoading } = useLenderProducts();
  const { data: lenders = [] } = useLenders();
  const createProduct = useCreateLenderProduct();
  const updateProduct = useUpdateLenderProduct();
  const deleteProduct = useDeleteLenderProduct();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<LenderProduct | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    lender_id: '',
    is_active: true,
  });

  const getLenderName = (lenderId: string) => {
    return lenders.find((l) => l.id === lenderId)?.name || 'Unknown';
  };

  const openCreateDialog = () => {
    setEditingProduct(null);
    setFormData({ name: '', code: '', lender_id: '', is_active: true });
    setIsDialogOpen(true);
  };

  const openEditDialog = (product: LenderProduct) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      code: product.code,
      lender_id: product.lender_id,
      is_active: product.is_active,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.code || !formData.lender_id) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      if (editingProduct) {
        await updateProduct.mutateAsync({
          id: editingProduct.id,
          ...formData,
        });
      } else {
        await createProduct.mutateAsync(formData);
      }
      setIsDialogOpen(false);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const handleDelete = async (product: LenderProduct) => {
    try {
      await deleteProduct.mutateAsync(product.id);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const columns: Column<LenderProduct>[] = [
    {
      key: 'name',
      header: 'Product',
      render: (product) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">{product.name}</p>
            <p className="text-sm text-muted-foreground">{product.code}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'lender',
      header: 'Lender',
      render: (product) => (
        <span className="text-foreground">
          {product.lender?.name || getLenderName(product.lender_id)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (product) => <StatusBadge active={product.is_active} />,
    },
    {
      key: 'created',
      header: 'Created',
      render: (product) => (
        <span className="text-muted-foreground">
          {new Date(product.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      render: (product) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => openEditDialog(product)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleDelete(product)}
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
      <AppLayout title="Lender Products">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Lender Products"
      actions={
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      }
    >
      {products.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No lender products yet"
          description="Add products to your lenders to start building your catalog."
          actionLabel="Add Product"
          onAction={openCreateDialog}
        />
      ) : (
        <DataTable columns={columns} data={products} />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? 'Edit Lender Product' : 'Add New Lender Product'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Lender *</Label>
              <Select
                value={formData.lender_id}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, lender_id: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select lender" />
                </SelectTrigger>
                <SelectContent>
                  {lenders
                    .filter((l) => l.is_active)
                    .map((lender) => (
                      <SelectItem key={lender.id} value={lender.id}>
                        {lender.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter product name"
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
                placeholder="e.g., HDFC-HL"
              />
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
              disabled={createProduct.isPending || updateProduct.isPending}
            >
              {(createProduct.isPending || updateProduct.isPending) && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {editingProduct ? 'Save Changes' : 'Create Product'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
