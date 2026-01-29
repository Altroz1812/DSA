import { TeamMemberStatus, MEMBER_STATUS_CONFIG } from '@/types/rbac';
import { cn } from '@/lib/utils';

interface MemberStatusBadgeProps {
  status: TeamMemberStatus;
  className?: string;
}

export function MemberStatusBadge({ status, className }: MemberStatusBadgeProps) {
  const config = MEMBER_STATUS_CONFIG[status];
  
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}
