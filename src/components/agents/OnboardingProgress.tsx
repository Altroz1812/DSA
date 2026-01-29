import { Check, Circle, X } from 'lucide-react';
import { OnboardingStatus } from '@/types/agent';
import { cn } from '@/lib/utils';

interface OnboardingProgressProps {
  status: OnboardingStatus;
}

const steps = [
  { key: 'kyc', label: 'KYC Verification' },
  { key: 'training', label: 'Training' },
  { key: 'agreement', label: 'Agreement' },
  { key: 'approval', label: 'Approval' },
];

const statusToStep: Record<OnboardingStatus, number> = {
  pending: 0,
  kyc_submitted: 0,
  kyc_verified: 1,
  training_pending: 1,
  training_completed: 2,
  agreement_pending: 2,
  approved: 4,
  rejected: -1,
};

export function OnboardingProgress({ status }: OnboardingProgressProps) {
  const currentStep = statusToStep[status];
  const isRejected = status === 'rejected';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > index;
          const isCurrent = currentStep === index;
          
          return (
            <div key={step.key} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors',
                    isRejected
                      ? 'border-destructive bg-destructive/10'
                      : isCompleted
                      ? 'border-success bg-success text-success-foreground'
                      : isCurrent
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-muted bg-muted text-muted-foreground'
                  )}
                >
                  {isRejected ? (
                    <X className="h-5 w-5 text-destructive" />
                  ) : isCompleted ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </div>
                <span
                  className={cn(
                    'mt-2 text-xs font-medium',
                    isCompleted || isCurrent
                      ? 'text-foreground'
                      : 'text-muted-foreground'
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'h-0.5 flex-1 mx-2',
                    isCompleted ? 'bg-success' : 'bg-muted'
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
