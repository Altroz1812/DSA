export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'document_verification'
  | 'credit_check'
  | 'underwriting'
  | 'approved'
  | 'rejected'
  | 'disbursed';

export type WorkflowStageType = 'manual' | 'automatic' | 'conditional';

export interface WorkflowStage {
  id: string;
  name: string;
  status: ApplicationStatus;
  order: number;
  type: WorkflowStageType;
  description: string;
  required_actions: string[];
  next_stages: string[];
  sla_hours?: number;
}

export interface Application {
  id: string;
  application_number: string;
  agent_id: string;
  agent_name: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  product_id: string;
  lender_id: string;
  loan_amount: number;
  status: ApplicationStatus;
  current_stage_id: string;
  assigned_to?: string;
  assigned_to_name?: string;
  created_at: string;
  updated_at: string;
  submitted_at?: string;
}

export interface ApplicationActivity {
  id: string;
  application_id: string;
  action: string;
  from_status?: ApplicationStatus;
  to_status?: ApplicationStatus;
  performed_by: string;
  performed_by_name: string;
  notes?: string;
  created_at: string;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  lender_id?: string;
  product_id?: string;
  is_default: boolean;
  stages: WorkflowStage[];
  created_at: string;
}

export const APPLICATION_STATUS_CONFIG: Record<ApplicationStatus, { label: string; color: string; icon: string }> = {
  draft: { label: 'Draft', color: 'bg-muted text-muted-foreground', icon: 'FileEdit' },
  submitted: { label: 'Submitted', color: 'bg-blue-500/10 text-blue-600', icon: 'Send' },
  document_verification: { label: 'Doc Verification', color: 'bg-amber-500/10 text-amber-600', icon: 'FileSearch' },
  credit_check: { label: 'Credit Check', color: 'bg-purple-500/10 text-purple-600', icon: 'CreditCard' },
  underwriting: { label: 'Underwriting', color: 'bg-orange-500/10 text-orange-600', icon: 'ClipboardCheck' },
  approved: { label: 'Approved', color: 'bg-success/10 text-success', icon: 'CheckCircle' },
  rejected: { label: 'Rejected', color: 'bg-destructive/10 text-destructive', icon: 'XCircle' },
  disbursed: { label: 'Disbursed', color: 'bg-primary/10 text-primary', icon: 'Banknote' },
};

export const STAGE_TYPE_CONFIG: Record<WorkflowStageType, { label: string; color: string }> = {
  manual: { label: 'Manual', color: 'bg-blue-500/10 text-blue-600' },
  automatic: { label: 'Automatic', color: 'bg-green-500/10 text-green-600' },
  conditional: { label: 'Conditional', color: 'bg-purple-500/10 text-purple-600' },
};
