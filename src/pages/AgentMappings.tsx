import { useState } from 'react';
import { Shield, Check, X, Plus, Filter, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AgentLenderProduct } from '@/types/database';
import { useAgents } from '@/hooks/use-agents';
import { useLenderProducts } from '@/hooks/use-lender-products';
import { toast } from 'sonner';

export default function AgentMappings() {
  const queryClient = useQueryClient();
  const { data: agents = [] } = useAgents();
  const { data: lenderProducts = [] } = useLenderProducts();
  
  const [filterLender, setFilterLender] = useState<string>('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    agent_id: '',
    lender_product_id: '',
    is_active: true,
  });

  const { data: mappings = [], isLoading } = useQuery({
    queryKey: ['agent-lender-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('agent_lender_products')
        .select(`
          *,
          agent:agents(*),
          lender_product:lender_products(
            *,
            lender:lenders(*)
          )
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as AgentLenderProduct[];
    },
  });

  const createMapping = useMutation({
    mutationFn: async (mapping: { agent_id: string; lender_product_id: string; is_active: boolean }) => {
      const { data, error } = await supabase
        .from('agent_lender_products')
        .insert(mapping)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agent-lender-products'] });
      toast.success('Mapping created successfully');
      setIsDialogOpen(false);
    },
    onError: (error) => {
      toast.error('Failed to create mapping: ' + error.message);
    },
  });

  const toggleMapping = useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { data, error } = await supabase
        .from('agent_lender_products')
        .update({ is_active })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agent-lender-products'] });
      toast.success('Mapping updated');
    },
    onError: (error) => {
      toast.error('Failed to update mapping: ' + error.message);
    },
  });

  const filteredMappings = filterLender === 'all' 
    ? mappings 
    : mappings.filter((m) => m.lender_product?.lender_id === filterLender);

  const activeCount = filteredMappings.filter((m) => m.is_active).length;
  const inactiveCount = filteredMappings.filter((m) => !m.is_active).length;

  const uniqueLenders = Array.from(
    new Map(
      lenderProducts
        .filter((p) => p.lender)
        .map((p) => [p.lender!.id, p.lender!])
    ).values()
  );

  const handleSubmit = async () => {
    if (!formData.agent_id || !formData.lender_product_id) {
      toast.error('Please select agent and product');
      return;
    }
    await createMapping.mutateAsync(formData);
  };

  const openCreateDialog = () => {
    setFormData({ agent_id: '', lender_product_id: '', is_active: true });
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <AppLayout title="Agent Mappings">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Agent Mappings"
      actions={
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Mapping
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{filteredMappings.length}</div>
              <p className="text-sm text-muted-foreground">Total Mappings</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-success">{activeCount}</div>
                <Check className="h-5 w-5 text-success" />
              </div>
              <p className="text-sm text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-destructive">{inactiveCount}</div>
                <X className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-sm text-muted-foreground">Inactive</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Filter className="h-4 w-4" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-64">
              <Label className="mb-2 block text-sm">Lender</Label>
              <Select value={filterLender} onValueChange={setFilterLender}>
                <SelectTrigger>
                  <SelectValue placeholder="All Lenders" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Lenders</SelectItem>
                  {uniqueLenders.map((lender) => (
                    <SelectItem key={lender.id} value={lender.id}>
                      {lender.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Mappings Table */}
        {filteredMappings.length === 0 ? (
          <EmptyState
            icon={Shield}
            title="No agent mappings"
            description="Create mappings to define which agents can sell which products."
            actionLabel="Add Mapping"
            onAction={openCreateDialog}
          />
        ) : (
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent</TableHead>
                    <TableHead>Lender</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Toggle</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMappings.map((mapping) => (
                    <TableRow key={mapping.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{mapping.agent?.name || '-'}</p>
                          <p className="text-sm text-muted-foreground">
                            {mapping.agent?.email || '-'}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>{mapping.lender_product?.lender?.name || '-'}</TableCell>
                      <TableCell>{mapping.lender_product?.name || '-'}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            mapping.is_active
                              ? 'bg-success/10 text-success'
                              : 'bg-destructive/10 text-destructive'
                          }`}
                        >
                          {mapping.is_active ? (
                            <>
                              <Check className="h-3 w-3" /> Active
                            </>
                          ) : (
                            <>
                              <X className="h-3 w-3" /> Inactive
                            </>
                          )}
                        </span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(mapping.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Switch
                          checked={mapping.is_active}
                          onCheckedChange={(checked) => 
                            toggleMapping.mutate({ id: mapping.id, is_active: checked })
                          }
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Add Mapping Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Agent Mapping</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Agent *</Label>
              <Select
                value={formData.agent_id}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, agent_id: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agent" />
                </SelectTrigger>
                <SelectContent>
                  {agents
                    .filter((a) => a.is_active)
                    .map((agent) => (
                      <SelectItem key={agent.id} value={agent.id}>
                        {agent.name} ({agent.email})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Lender Product *</Label>
              <Select
                value={formData.lender_product_id}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, lender_product_id: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select product" />
                </SelectTrigger>
                <SelectContent>
                  {lenderProducts
                    .filter((p) => p.is_active)
                    .map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.lender?.name} - {product.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label>Active</Label>
              <Switch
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
            <Button onClick={handleSubmit} disabled={createMapping.isPending}>
              {createMapping.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Mapping
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
