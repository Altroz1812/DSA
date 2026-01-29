import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Application, ApplicationActivity } from '@/types/database';
import { toast } from 'sonner';

export function useApplications() {
  return useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('applications')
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
      return data as Application[];
    },
  });
}

export function useApplication(id: string) {
  return useQuery({
    queryKey: ['applications', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('applications')
        .select(`
          *,
          agent:agents(*),
          lender_product:lender_products(
            *,
            lender:lenders(*)
          )
        `)
        .eq('id', id)
        .maybeSingle();
      
      if (error) throw error;
      return data as Application | null;
    },
    enabled: !!id,
  });
}

export function useApplicationActivities(applicationId: string) {
  return useQuery({
    queryKey: ['application-activities', applicationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('application_activities')
        .select('*')
        .eq('application_id', applicationId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as ApplicationActivity[];
    },
    enabled: !!applicationId,
  });
}

export function useCreateApplication() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (application: Omit<Application, 'id' | 'created_at' | 'updated_at' | 'agent' | 'lender_product'>) => {
      const { data, error } = await supabase
        .from('applications')
        .insert(application)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      toast.success('Application created successfully');
    },
    onError: (error) => {
      toast.error('Failed to create application: ' + error.message);
    },
  });
}

export function useUpdateApplication() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Application> & { id: string }) => {
      const { data, error } = await supabase
        .from('applications')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      toast.success('Application updated successfully');
    },
    onError: (error) => {
      toast.error('Failed to update application: ' + error.message);
    },
  });
}

export function useCreateApplicationActivity() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (activity: Omit<ApplicationActivity, 'id' | 'created_at'>) => {
      const { data, error } = await supabase
        .from('application_activities')
        .insert(activity)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['application-activities', variables.application_id] });
    },
    onError: (error) => {
      toast.error('Failed to log activity: ' + error.message);
    },
  });
}
