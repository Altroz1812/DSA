import { OnboardingStatus, ONBOARDING_STATUS_CONFIG } from '@/types/agent';
import { cn } from '@/lib/utils';

interface OnboardingStatusBadgeProps {
  status: OnboardingStatus;
  className?: string;
}

export function OnboardingStatusBadge({ status, className }: OnboardingStatusBadgeProps) {
  const config = ONBOARDING_STATUS_CONFIG[status];
  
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
