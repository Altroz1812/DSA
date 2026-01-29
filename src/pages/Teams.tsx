import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UsersRound, Plus, MoreHorizontal, Pencil, Trash2, Eye, Users, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { DataTable, Column } from '@/components/ui/data-table';
import { StatusBadge } from '@/components/ui/status-badge';
import { EmptyState } from '@/components/ui/empty-state';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Team } from '@/types/database';
import { useTeams, useCreateTeam, useUpdateTeam, useDeleteTeam } from '@/hooks/use-teams';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export default function Teams() {
  const navigate = useNavigate();
  const { data: teams = [], isLoading } = useTeams();
  const createTeam = useCreateTeam();
  const updateTeam = useUpdateTeam();
  const deleteTeam = useDeleteTeam();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    is_active: true,
  });

  // Get member counts for all teams
  const { data: memberCounts = {} } = useQuery({
    queryKey: ['team-member-counts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('team_members')
        .select('team_id');
      
      if (error) throw error;
      
      const counts: Record<string, number> = {};
      data.forEach((member) => {
        counts[member.team_id] = (counts[member.team_id] || 0) + 1;
      });
      return counts;
    },
  });

  const getMemberCount = (teamId: string) => memberCounts[teamId] || 0;

  const openCreateDialog = () => {
    setEditingTeam(null);
    setFormData({ name: '', is_active: true });
    setIsDialogOpen(true);
  };

  const openEditDialog = (team: Team) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      is_active: team.is_active,
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.name) {
      toast.error('Please enter a team name');
      return;
    }

    try {
      if (editingTeam) {
        await updateTeam.mutateAsync({
          id: editingTeam.id,
          ...formData,
        });
      } else {
        await createTeam.mutateAsync(formData);
      }
      setIsDialogOpen(false);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const handleDelete = async (team: Team) => {
    try {
      await deleteTeam.mutateAsync(team.id);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const columns: Column<Team>[] = [
    {
      key: 'name',
      header: 'Team',
      render: (team) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <UsersRound className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">{team.name}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'members',
      header: 'Members',
      render: (team) => (
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground">{getMemberCount(team.id)}</span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (team) => <StatusBadge active={team.is_active} />,
    },
    {
      key: 'created',
      header: 'Created',
      render: (team) => (
        <span className="text-muted-foreground">
          {new Date(team.created_at).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-12',
      render: (team) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => navigate(`/teams/${team.id}`)}>
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => openEditDialog(team)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => handleDelete(team)}
              className="text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  if (isLoading) {
    return (
      <AppLayout title="Teams">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Teams"
      actions={
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Create Team
        </Button>
      }
    >
      {teams.length === 0 ? (
        <EmptyState
          icon={UsersRound}
          title="No teams yet"
          description="Create teams to organize your users and manage access control."
          actionLabel="Create Team"
          onAction={openCreateDialog}
        />
      ) : (
        <DataTable columns={columns} data={teams} />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTeam ? 'Edit Team' : 'Create New Team'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Team Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Enter team name"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="active">Active</Label>
              <Switch
                id="active"
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, is_active: checked }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              disabled={createTeam.isPending || updateTeam.isPending}
            >
              {(createTeam.isPending || updateTeam.isPending) && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {editingTeam ? 'Save Changes' : 'Create Team'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
