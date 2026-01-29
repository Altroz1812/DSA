import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Loader2, Check, X } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAgent } from '@/hooks/use-agents';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { AgentLenderProduct } from '@/types/database';

export default function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: agent, isLoading } = useAgent(id || '');
  
  const { data: mappings = [] } = useQuery({
    queryKey: ['agent-mappings', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('agent_lender_products')
        .select(`
          *,
          lender_product:lender_products(
            *,
            lender:lenders(*)
          )
        `)
        .eq('agent_id', id);
      
      if (error) throw error;
      return data as AgentLenderProduct[];
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <AppLayout title="Agent Details">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  if (!agent) {
    return (
      <AppLayout title="Agent Not Found">
        <div className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg text-muted-foreground">Agent not found</p>
          <Button onClick={() => navigate('/agents')} className="mt-4">
            Back to Agents
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title={agent.name}
      actions={
        <Button variant="outline" onClick={() => navigate('/agents')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Agent Info Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <span className="text-xl font-bold text-primary">
                    {agent.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{agent.name}</h2>
                  <p className="text-muted-foreground">{agent.email}</p>
                  <div className="mt-2">
                    <StatusBadge active={agent.is_active} />
                  </div>
                </div>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <p>{agent.phone || 'No phone'}</p>
                <p className="mt-1">Created: {new Date(agent.created_at).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Mappings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Product Mappings</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lender</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                      No product mappings for this agent
                    </TableCell>
                  </TableRow>
                ) : (
                  mappings.map((mapping) => (
                    <TableRow key={mapping.id}>
                      <TableCell className="font-medium">
                        {mapping.lender_product?.lender?.name || '-'}
                      </TableCell>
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
                        {mapping.start_date ? new Date(mapping.start_date).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {mapping.end_date ? new Date(mapping.end_date).toLocaleDateString() : '-'}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
