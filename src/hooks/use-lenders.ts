import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Lender } from '@/types/database';
import { toast } from 'sonner';

export function useLenders() {
  return useQuery({
    queryKey: ['lenders'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lenders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Lender[];
    },
  });
}

export function useCreateLender() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (lender: Omit<Lender, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('lenders')
        .insert(lender)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lenders'] });
      toast.success('Lender created successfully');
    },
    onError: (error) => {
      toast.error('Failed to create lender: ' + error.message);
    },
  });
}

export function useUpdateLender() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Lender> & { id: string }) => {
      const { data, error } = await supabase
        .from('lenders')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lenders'] });
      toast.success('Lender updated successfully');
    },
    onError: (error) => {
      toast.error('Failed to update lender: ' + error.message);
    },
  });
}

export function useDeleteLender() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('lenders')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lenders'] });
      toast.success('Lender deleted successfully');
    },
    onError: (error) => {
      toast.error('Failed to delete lender: ' + error.message);
    },
  });
}
