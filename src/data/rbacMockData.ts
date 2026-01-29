import { Role, Permission, RolePermission, Team, TeamMember, TeamInvitation } from '@/types/rbac';

export const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    scope: 'system',
    description: 'Full system access with all permissions',
    is_system: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Team Owner',
    scope: 'team',
    description: 'Full access to team resources and member management',
    is_system: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Team Admin',
    scope: 'team',
    description: 'Manage team members and view reports',
    is_system: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    name: 'Team Member',
    scope: 'team',
    description: 'View and manage assigned data only',
    is_system: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '5',
    name: 'Agent Manager',
    scope: 'agent',
    description: 'Manage agents and view agent reports',
    is_system: false,
    created_at: '2024-01-15T00:00:00Z',
  },
  {
    id: '6',
    name: 'Lender Admin',
    scope: 'lender',
    description: 'Manage lender products and eligibility rules',
    is_system: false,
    created_at: '2024-01-15T00:00:00Z',
  },
];

export const mockPermissions: Permission[] = [
  { id: '1', name: 'agents:create', resource: 'agents', action: 'create', description: 'Create new agents' },
  { id: '2', name: 'agents:read', resource: 'agents', action: 'read', description: 'View agents' },
  { id: '3', name: 'agents:update', resource: 'agents', action: 'update', description: 'Update agents' },
  { id: '4', name: 'agents:delete', resource: 'agents', action: 'delete', description: 'Delete agents' },
  { id: '5', name: 'lenders:create', resource: 'lenders', action: 'create', description: 'Create new lenders' },
  { id: '6', name: 'lenders:read', resource: 'lenders', action: 'read', description: 'View lenders' },
  { id: '7', name: 'lenders:update', resource: 'lenders', action: 'update', description: 'Update lenders' },
  { id: '8', name: 'lenders:delete', resource: 'lenders', action: 'delete', description: 'Delete lenders' },
  { id: '9', name: 'products:create', resource: 'products', action: 'create', description: 'Create products' },
  { id: '10', name: 'products:read', resource: 'products', action: 'read', description: 'View products' },
  { id: '11', name: 'products:update', resource: 'products', action: 'update', description: 'Update products' },
  { id: '12', name: 'products:delete', resource: 'products', action: 'delete', description: 'Delete products' },
  { id: '13', name: 'team:invite', resource: 'team', action: 'invite', description: 'Invite team members' },
  { id: '14', name: 'team:manage_roles', resource: 'team', action: 'manage_roles', description: 'Manage member roles' },
  { id: '15', name: 'team:settings', resource: 'team', action: 'settings', description: 'Manage team settings' },
  { id: '16', name: 'reports:view', resource: 'reports', action: 'view', description: 'View reports' },
  { id: '17', name: 'reports:export', resource: 'reports', action: 'export', description: 'Export reports' },
];

export const mockRolePermissions: RolePermission[] = [
  // Super Admin has all permissions
  ...mockPermissions.map((p, i) => ({ id: `rp-1-${i}`, role_id: '1', permission_id: p.id })),
  // Team Owner
  { id: 'rp-2-1', role_id: '2', permission_id: '13' },
  { id: 'rp-2-2', role_id: '2', permission_id: '14' },
  { id: 'rp-2-3', role_id: '2', permission_id: '15' },
  { id: 'rp-2-4', role_id: '2', permission_id: '16' },
  { id: 'rp-2-5', role_id: '2', permission_id: '17' },
  // Team Admin
  { id: 'rp-3-1', role_id: '3', permission_id: '13' },
  { id: 'rp-3-2', role_id: '3', permission_id: '16' },
  // Team Member
  { id: 'rp-4-1', role_id: '4', permission_id: '2' },
  { id: 'rp-4-2', role_id: '4', permission_id: '6' },
  { id: 'rp-4-3', role_id: '4', permission_id: '10' },
];

export const mockTeams: Team[] = [
  {
    id: '1',
    name: 'Mumbai Operations',
    slug: 'mumbai-ops',
    owner_id: 'user-1',
    is_active: true,
    created_at: '2024-01-10T00:00:00Z',
  },
  {
    id: '2',
    name: 'Delhi Sales',
    slug: 'delhi-sales',
    owner_id: 'user-2',
    is_active: true,
    created_at: '2024-01-12T00:00:00Z',
  },
  {
    id: '3',
    name: 'Bangalore Tech',
    slug: 'bangalore-tech',
    owner_id: 'user-3',
    is_active: false,
    created_at: '2024-01-15T00:00:00Z',
  },
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    team_id: '1',
    user_id: 'user-1',
    user_name: 'Vikram Singh',
    user_email: 'vikram@example.com',
    role_id: '2',
    status: 'active',
    joined_at: '2024-01-10T00:00:00Z',
  },
  {
    id: '2',
    team_id: '1',
    user_id: 'user-4',
    user_name: 'Anita Desai',
    user_email: 'anita@example.com',
    role_id: '3',
    status: 'active',
    joined_at: '2024-01-11T00:00:00Z',
  },
  {
    id: '3',
    team_id: '1',
    user_id: 'user-5',
    user_name: 'Rahul Mehta',
    user_email: 'rahul@example.com',
    role_id: '4',
    status: 'active',
    joined_at: '2024-01-12T00:00:00Z',
  },
  {
    id: '4',
    team_id: '1',
    user_id: 'user-6',
    user_name: 'Priya Kapoor',
    user_email: 'priya.k@example.com',
    role_id: '4',
    status: 'invited',
    joined_at: '2024-01-20T00:00:00Z',
  },
  {
    id: '5',
    team_id: '2',
    user_id: 'user-2',
    user_name: 'Amit Sharma',
    user_email: 'amit@example.com',
    role_id: '2',
    status: 'active',
    joined_at: '2024-01-12T00:00:00Z',
  },
];

export const mockInvitations: TeamInvitation[] = [
  {
    id: '1',
    team_id: '1',
    email: 'priya.k@example.com',
    role_id: '4',
    invited_by: 'user-1',
    status: 'pending',
    expires_at: '2024-02-20T00:00:00Z',
    created_at: '2024-01-20T00:00:00Z',
  },
  {
    id: '2',
    team_id: '1',
    email: 'new.user@example.com',
    role_id: '4',
    invited_by: 'user-1',
    status: 'pending',
    expires_at: '2024-02-22T00:00:00Z',
    created_at: '2024-01-22T00:00:00Z',
  },
];
