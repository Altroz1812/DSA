import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { LenderProduct } from '@/types/database';
import { toast } from 'sonner';
import { Json } from '@/integrations/supabase/types';

export function useLenderProducts() {
  return useQuery({
    queryKey: ['lender-products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lender_products')
        .select(`
          *,
          lender:lenders(*)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as LenderProduct[];
    },
  });
}

export function useCreateLenderProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (product: { 
      name: string; 
      code: string; 
      lender_id: string; 
      product_template_id?: string | null;
      financial_terms?: Json;
      is_active?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('lender_products')
        .insert(product)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lender-products'] });
      toast.success('Lender product created successfully');
    },
    onError: (error) => {
      toast.error('Failed to create product: ' + error.message);
    },
  });
}

export function useUpdateLenderProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { 
      id: string; 
      name?: string; 
      code?: string; 
      lender_id?: string;
      product_template_id?: string | null;
      financial_terms?: Json;
      is_active?: boolean;
    }) => {
      const { data, error } = await supabase
        .from('lender_products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lender-products'] });
      toast.success('Lender product updated successfully');
    },
    onError: (error) => {
      toast.error('Failed to update product: ' + error.message);
    },
  });
}

export function useDeleteLenderProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('lender_products')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lender-products'] });
      toast.success('Lender product deleted successfully');
    },
    onError: (error) => {
      toast.error('Failed to delete product: ' + error.message);
    },
  });
}
