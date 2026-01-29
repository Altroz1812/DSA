import { RoleScope, ROLE_SCOPE_CONFIG } from '@/types/database';
import { cn } from '@/lib/utils';

interface RoleScopeBadgeProps {
  scope: RoleScope;
  className?: string;
}

export function RoleScopeBadge({ scope, className }: RoleScopeBadgeProps) {
  const config = ROLE_SCOPE_CONFIG[scope];
  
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
