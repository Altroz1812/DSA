export type OnboardingStatus = 
  | 'pending'
  | 'kyc_submitted'
  | 'kyc_verified'
  | 'training_pending'
  | 'training_completed'
  | 'agreement_pending'
  | 'approved'
  | 'rejected';

export type DocumentStatus = 'pending' | 'uploaded' | 'verified' | 'rejected';

export type DocumentType = 
  | 'pan_card'
  | 'aadhaar'
  | 'address_proof'
  | 'bank_statement'
  | 'photo'
  | 'agreement';

export interface Agent {
  id: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  pan_number?: string;
  is_active: boolean;
  created_at: string;
}

export interface AgentOnboarding {
  id: string;
  agent_id: string;
  status: OnboardingStatus;
  kyc_verified_at?: string;
  training_completed_at?: string;
  agreement_signed_at?: string;
  approved_by?: string;
  approved_at?: string;
  rejection_reasons?: string[];
}

export interface AgentDocument {
  id: string;
  agent_id: string;
  document_type: DocumentType;
  file_name: string;
  file_url: string;
  verification_status: DocumentStatus;
  verified_by?: string;
  verified_at?: string;
  remarks?: string;
}

export interface AgentEligibility {
  id: string;
  agent_id: string;
  lender_id: string;
  product_id: string;
  is_eligible: boolean;
  criteria_met?: Record<string, boolean>;
  evaluated_at: string;
  expires_at?: string;
}

export interface EligibilityRule {
  id: string;
  lender_id: string;
  product_id: string;
  criteria: {
    min_experience_months?: number;
    required_documents?: DocumentType[];
    required_certifications?: string[];
  };
  is_active: boolean;
}

export const ONBOARDING_STATUS_CONFIG: Record<OnboardingStatus, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-muted text-muted-foreground' },
  kyc_submitted: { label: 'KYC Submitted', color: 'bg-warning/10 text-warning' },
  kyc_verified: { label: 'KYC Verified', color: 'bg-primary/10 text-primary' },
  training_pending: { label: 'Training Pending', color: 'bg-warning/10 text-warning' },
  training_completed: { label: 'Training Done', color: 'bg-primary/10 text-primary' },
  agreement_pending: { label: 'Agreement Pending', color: 'bg-warning/10 text-warning' },
  approved: { label: 'Approved', color: 'bg-success/10 text-success' },
  rejected: { label: 'Rejected', color: 'bg-destructive/10 text-destructive' },
};

export const DOCUMENT_TYPES: { value: DocumentType; label: string }[] = [
  { value: 'pan_card', label: 'PAN Card' },
  { value: 'aadhaar', label: 'Aadhaar Card' },
  { value: 'address_proof', label: 'Address Proof' },
  { value: 'bank_statement', label: 'Bank Statement' },
  { value: 'photo', label: 'Photo' },
  { value: 'agreement', label: 'Agreement' },
];

export const DOCUMENT_STATUS_CONFIG: Record<DocumentStatus, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-muted text-muted-foreground' },
  uploaded: { label: 'Uploaded', color: 'bg-warning/10 text-warning' },
  verified: { label: 'Verified', color: 'bg-success/10 text-success' },
  rejected: { label: 'Rejected', color: 'bg-destructive/10 text-destructive' },
};
