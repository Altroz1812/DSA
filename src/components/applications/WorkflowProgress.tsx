import { Check, Circle, X } from 'lucide-react';
import { WorkflowStage, ApplicationStatus } from '@/types/application';
import { cn } from '@/lib/utils';

interface WorkflowProgressProps {
  stages: WorkflowStage[];
  currentStatus: ApplicationStatus;
  className?: string;
}

const statusOrder: ApplicationStatus[] = [
  'draft',
  'submitted',
  'document_verification',
  'credit_check',
  'underwriting',
  'approved',
  'disbursed',
];

export function WorkflowProgress({ stages, currentStatus, className }: WorkflowProgressProps) {
  const currentIndex = statusOrder.indexOf(currentStatus);
  const isRejected = currentStatus === 'rejected';

  // Filter to main flow stages (exclude rejected for display)
  const mainStages = stages.filter((s) => s.status !== 'rejected');

  return (
    <div className={cn('w-full', className)}>
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-0 top-4 h-0.5 w-full bg-muted" />
        <div
          className={cn(
            'absolute left-0 top-4 h-0.5 transition-all duration-500',
            isRejected ? 'bg-destructive' : 'bg-primary'
          )}
          style={{
            width: isRejected
              ? '100%'
              : `${(currentIndex / (statusOrder.length - 1)) * 100}%`,
          }}
        />

        {/* Stages */}
        <div className="relative flex justify-between">
          {mainStages.map((stage, index) => {
            const stageIndex = statusOrder.indexOf(stage.status);
            const isCompleted = !isRejected && stageIndex < currentIndex;
            const isCurrent = stage.status === currentStatus;
            const isPending = !isRejected && stageIndex > currentIndex;

            return (
              <div
                key={stage.id}
                className="flex flex-col items-center"
                style={{ width: `${100 / mainStages.length}%` }}
              >
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all',
                    isCompleted && 'border-primary bg-primary text-primary-foreground',
                    isCurrent && !isRejected && 'border-primary bg-primary/10 text-primary',
                    isCurrent && isRejected && 'border-destructive bg-destructive text-destructive-foreground',
                    isPending && 'border-muted bg-background text-muted-foreground'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : isRejected && isCurrent ? (
                    <X className="h-4 w-4" />
                  ) : (
                    <Circle className="h-3 w-3" />
                  )}
                </div>
                <span
                  className={cn(
                    'mt-2 text-center text-xs font-medium',
                    (isCompleted || isCurrent) && !isRejected && 'text-foreground',
                    isCurrent && isRejected && 'text-destructive',
                    isPending && 'text-muted-foreground'
                  )}
                >
                  {stage.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {isRejected && (
        <div className="mt-4 rounded-lg bg-destructive/10 p-3 text-center text-sm text-destructive">
          Application was rejected at {stages.find((s) => s.status === currentStatus)?.name || 'unknown stage'}
        </div>
      )}
    </div>
  );
}
