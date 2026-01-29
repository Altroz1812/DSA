export interface Lender {
  id: string;
  name: string;
  code: string;
  logo?: string;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  lender_id: string;
  name: string;
  code: string;
  type: 'home_loan' | 'personal_loan' | 'business_loan' | 'auto_loan' | 'education_loan';
  is_active: boolean;
  created_at: string;
}

export interface Scheme {
  id: string;
  product_id: string;
  name: string;
  code: string;
  interest_rate: number;
  tenure_min: number;
  tenure_max: number;
  min_amount: number;
  max_amount: number;
  processing_fee: number;
  is_active: boolean;
  created_at: string;
}

export type ProductType = Product['type'];

export const PRODUCT_TYPES: { value: ProductType; label: string }[] = [
  { value: 'home_loan', label: 'Home Loan' },
  { value: 'personal_loan', label: 'Personal Loan' },
  { value: 'business_loan', label: 'Business Loan' },
  { value: 'auto_loan', label: 'Auto Loan' },
  { value: 'education_loan', label: 'Education Loan' },
];
