import { ChevronRightIcon } from "lucide-react";

const PROGRESS_STEPS = ["Select Dentist", "Choose Time", "Confirm"];

function ProgressSteps({ currentStep }: { currentStep: number }) {
  return (
    <div className="mb-6 flex items-center gap-2 sm:mb-8 sm:gap-4">
      {PROGRESS_STEPS.map((stepName, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep >= stepNumber;
        const isCurrent = currentStep === stepNumber;

        return (
          <div key={stepNumber} className="flex shrink-0 items-center gap-2">
            {/* step circle */}
            <div
              className={`size-7 sm:size-8 shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${
                isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {stepNumber}
            </div>

            {/* step name */}
            <span
              className={`text-sm ${isActive ? "text-foreground" : "text-muted-foreground"} ${
                isCurrent ? "inline" : "hidden sm:inline"
              }`}
            >
              {stepName}
            </span>

            {/* arrow (not shown for last step) */}
            {stepNumber < PROGRESS_STEPS.length && (
              <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
        );
      })}
    </div>
  );
}
export default ProgressSteps;