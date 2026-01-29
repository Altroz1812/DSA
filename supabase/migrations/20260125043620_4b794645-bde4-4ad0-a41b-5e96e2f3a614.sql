-- Create custom enum types for the application
CREATE TYPE app_role AS ENUM (
  'super_admin',
  'admin',
  'ops',
  'manager',
  'agent'
);

CREATE TYPE role_scope AS ENUM (
  'system',
  'team',
  'lender'
);

CREATE TYPE application_status AS ENUM (
  'draft',
  'submitted',
  'document_verification',
  'credit_check',
  'underwriting',
  'approved',
  'rejected',
  'disbursed'
);

CREATE TYPE document_status AS ENUM (
  'pending',
  'verified',
  'rejected'
);