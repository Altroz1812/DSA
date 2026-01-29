import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  UserPlus,
  MoreHorizontal,
  Trash2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { RoleScopeBadge } from '@/components/rbac/RoleScopeBadge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTeam, useTeamMembers } from '@/hooks/use-teams';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Role, RoleScope } from '@/types/database';
import { toast } from 'sonner';

export default function TeamDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const { data: team, isLoading: isLoadingTeam } = useTeam(id || '');
  const { data: members = [], isLoading: isLoadingMembers } = useTeamMembers(id || '');
  
  const { data: roles = [] } = useQuery({
    queryKey: ['roles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('roles')
        .select('*')
        .order('name');
      if (error) throw error;
      return data as Role[];
    },
  });

  const [isAddMemberDialogOpen, setIsAddMemberDialogOpen] = useState(false);
  const [memberFormData, setMemberFormData] = useState({
    user_id: '',
    role_id: '',
  });

  const removeMember = useMutation({
    mutationFn: async (memberId: string) => {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', memberId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members', id] });
      toast.success('Member removed from team');
    },
    onError: (error) => {
      toast.error('Failed to remove member: ' + error.message);
    },
  });

  const teamRoles = roles.filter((r) => r.scope === 'team');

  if (isLoadingTeam || isLoadingMembers) {
    return (
      <AppLayout title="Team Details">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  if (!team) {
    return (
      <AppLayout title="Team Not Found">
        <div className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
          <p className="mt-4 text-lg text-muted-foreground">Team not found</p>
          <Button onClick={() => navigate('/teams')} className="mt-4">
            Back to Teams
          </Button>
        </div>
      </AppLayout>
    );
  }

  const getRoleName = (roleId: string | null) => {
    if (!roleId) return 'No Role';
    return roles.find((r) => r.id === roleId)?.name || 'Unknown';
  };

  const getRole = (roleId: string | null) => {
    if (!roleId) return null;
    return roles.find((r) => r.id === roleId);
  };

  const handleRemoveMember = (memberId: string) => {
    removeMember.mutate(memberId);
  };

  return (
    <AppLayout
      title={team.name}
      actions={
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/teams')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <Button onClick={() => setIsAddMemberDialogOpen(true)}>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Member
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Team Info */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold">{team.name}</h2>
                <div className="mt-3">
                  <StatusBadge active={team.is_active} />
                </div>
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <p>Created {new Date(team.created_at).toLocaleDateString()}</p>
                <p className="mt-1">{members.length} members</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No members in this team
                    </TableCell>
                  </TableRow>
                ) : (
                  members.map((member) => {
                    const role = getRole(member.role_id);
                    return (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
                              <span className="text-sm font-medium text-primary">
                                {member.user_id.substring(0, 2).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">{member.user_id.substring(0, 8)}...</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span>{getRoleName(member.role_id)}</span>
                            {role?.scope && (
                              <RoleScopeBadge scope={role.scope as RoleScope} />
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(member.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => handleRemoveMember(member.id)}
                                className="text-destructive"
                              >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Remove
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add Member Dialog */}
      <Dialog open={isAddMemberDialogOpen} onOpenChange={setIsAddMemberDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Team Member</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="user_id">User ID *</Label>
              <Input
                id="user_id"
                value={memberFormData.user_id}
                onChange={(e) =>
                  setMemberFormData((prev) => ({ ...prev, user_id: e.target.value }))
                }
                placeholder="Enter user UUID"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select
                value={memberFormData.role_id}
                onValueChange={(value) =>
                  setMemberFormData((prev) => ({ ...prev, role_id: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {teamRoles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddMemberDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              toast.info('Add member functionality requires auth setup');
              setIsAddMemberDialogOpen(false);
            }}>
              Add Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
