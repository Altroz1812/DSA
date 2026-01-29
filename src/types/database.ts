// Database types matching the finalized schema

export type AppRole = 'super_admin' | 'admin' | 'ops' | 'manager' | 'agent';

export type RoleScope = 'system' | 'team' | 'lender';

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'document_verification'
  | 'credit_check'
  | 'underwriting'
  | 'approved'
  | 'rejected'
  | 'disbursed';

export type DocumentStatus = 'pending' | 'verified' | 'rejected';

// Core entities
export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  service_id: string;
  name: string;
  code: string;
  is_active: boolean;
}

export interface ProductTemplate {
  id: string;
  category_id: string;
  name: string;
  code: string;
  attributes: Record<string, unknown>;
  is_active: boolean;
}

export interface Lender {
  id: string;
  name: string;
  lender_type: string;
  code: string;
  is_active: boolean;
  created_at: string;
}

export interface LenderProduct {
  id: string;
  lender_id: string;
  product_template_id: string | null;
  name: string;
  code: string;
  financial_terms: Record<string, unknown>;
  is_active: boolean;
  created_at: string;
  // Joined fields
  lender?: Lender;
  product_template?: ProductTemplate;
}

export interface Agent {
  id: string;
  user_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  created_at: string;
}

export interface AgentLenderProduct {
  id: string;
  agent_id: string;
  lender_product_id: string;
  start_date: string | null;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  // Joined fields
  agent?: Agent;
  lender_product?: LenderProduct;
}

export interface Application {
  id: string;
  application_number: string;
  agent_id: string | null;
  lender_product_id: string | null;
  applicant_name: string;
  applicant_phone: string;
  loan_amount: number | null;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
  // Joined fields
  agent?: Agent;
  lender_product?: LenderProduct;
}

export interface ApplicationDocument {
  id: string;
  application_id: string;
  document_type: string | null;
  file_path: string | null;
  status: DocumentStatus;
  uploaded_at: string;
}

export interface ApplicationActivity {
  id: string;
  application_id: string;
  action: string;
  from_status: ApplicationStatus | null;
  to_status: ApplicationStatus | null;
  performed_by: string | null;
  remarks: string | null;
  created_at: string;
}

export interface CommissionRule {
  id: string;
  lender_product_id: string | null;
  commission_type: string | null;
  commission_value: number | null;
  is_active: boolean;
  created_at: string;
}

export interface CommissionPayout {
  id: string;
  agent_id: string;
  application_id: string | null;
  amount: number;
  status: string;
  payout_date: string | null;
  created_at: string;
}

export interface Role {
  id: string;
  name: string;
  scope: RoleScope | null;
  created_at: string;
}

export interface RolePermission {
  id: string;
  role_id: string;
  permission: string;
}

export interface ContextPermission {
  id: string;
  role_id: string | null;
  lender_product_id: string | null;
  action: string | null;
  approval_limit: number | null;
  created_at: string;
}

export interface Team {
  id: string;
  name: string;
  is_active: boolean;
  created_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  role_id: string | null;
  created_at: string;
  // Joined
  team?: Team;
  role?: Role;
  profile?: Profile;
}

export interface Customer {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  pan: string | null;
  aadhaar: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  is_active: boolean;
  created_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
}

// Config objects for UI display
export const APPLICATION_STATUS_CONFIG: Record<ApplicationStatus, { label: string; color: string }> = {
  draft: { label: 'Draft', color: 'bg-muted text-muted-foreground' },
  submitted: { label: 'Submitted', color: 'bg-blue-500/10 text-blue-600' },
  document_verification: { label: 'Doc Verification', color: 'bg-amber-500/10 text-amber-600' },
  credit_check: { label: 'Credit Check', color: 'bg-purple-500/10 text-purple-600' },
  underwriting: { label: 'Underwriting', color: 'bg-orange-500/10 text-orange-600' },
  approved: { label: 'Approved', color: 'bg-success/10 text-success' },
  rejected: { label: 'Rejected', color: 'bg-destructive/10 text-destructive' },
  disbursed: { label: 'Disbursed', color: 'bg-primary/10 text-primary' },
};

export const DOCUMENT_STATUS_CONFIG: Record<DocumentStatus, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-warning/10 text-warning' },
  verified: { label: 'Verified', color: 'bg-success/10 text-success' },
  rejected: { label: 'Rejected', color: 'bg-destructive/10 text-destructive' },
};

export const ROLE_SCOPE_CONFIG: Record<RoleScope, { label: string; color: string }> = {
  system: { label: 'System', color: 'bg-destructive/10 text-destructive' },
  team: { label: 'Team', color: 'bg-primary/10 text-primary' },
  lender: { label: 'Lender', color: 'bg-warning/10 text-warning' },
};

export const LENDER_TYPES = [
  { value: 'bank', label: 'Bank' },
  { value: 'nbfc', label: 'NBFC' },
  { value: 'insurer', label: 'Insurer' },
  { value: 'amc', label: 'AMC' },
];

export const SERVICE_TYPES = [
  { value: 'lending', label: 'Lending' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'investment', label: 'Investment' },
  { value: 'others', label: 'Others' },
];
