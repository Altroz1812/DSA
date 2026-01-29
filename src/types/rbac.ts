export type RoleScope = 'system' | 'team' | 'agent' | 'lender';

export type TeamMemberStatus = 'active' | 'invited' | 'inactive';

export type InvitationStatus = 'pending' | 'accepted' | 'expired' | 'cancelled';

export interface Role {
  id: string;
  name: string;
  scope: RoleScope;
  description: string;
  is_system: boolean;
  created_at: string;
}

export interface Permission {
  id: string;
  name: string;
  resource: string;
  action: string;
  description: string;
}

export interface RolePermission {
  id: string;
  role_id: string;
  permission_id: string;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  is_active: boolean;
  settings?: Record<string, unknown>;
  created_at: string;
}

export interface TeamMember {
  id: string;
  team_id: string;
  user_id: string;
  user_name: string;
  user_email: string;
  role_id: string;
  status: TeamMemberStatus;
  joined_at: string;
}

export interface TeamInvitation {
  id: string;
  team_id: string;
  email: string;
  role_id: string;
  invited_by: string;
  status: InvitationStatus;
  expires_at: string;
  created_at: string;
}

export const ROLE_SCOPE_CONFIG: Record<RoleScope, { label: string; color: string }> = {
  system: { label: 'System', color: 'bg-destructive/10 text-destructive' },
  team: { label: 'Team', color: 'bg-primary/10 text-primary' },
  agent: { label: 'Agent', color: 'bg-success/10 text-success' },
  lender: { label: 'Lender', color: 'bg-warning/10 text-warning' },
};

export const MEMBER_STATUS_CONFIG: Record<TeamMemberStatus, { label: string; color: string }> = {
  active: { label: 'Active', color: 'bg-success/10 text-success' },
  invited: { label: 'Invited', color: 'bg-warning/10 text-warning' },
  inactive: { label: 'Inactive', color: 'bg-muted text-muted-foreground' },
};

export const INVITATION_STATUS_CONFIG: Record<InvitationStatus, { label: string; color: string }> = {
  pending: { label: 'Pending', color: 'bg-warning/10 text-warning' },
  accepted: { label: 'Accepted', color: 'bg-success/10 text-success' },
  expired: { label: 'Expired', color: 'bg-muted text-muted-foreground' },
  cancelled: { label: 'Cancelled', color: 'bg-destructive/10 text-destructive' },
};
