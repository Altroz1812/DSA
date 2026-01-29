import { WorkflowStageType, STAGE_TYPE_CONFIG } from '@/types/application';
import { cn } from '@/lib/utils';

interface StageTypeBadgeProps {
  type: WorkflowStageType;
  className?: string;
}

export function StageTypeBadge({ type, className }: StageTypeBadgeProps) {
  const config = STAGE_TYPE_CONFIG[type];
  
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}
