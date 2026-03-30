import { CheckCircleIcon, WarningIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type StatusCardProps = {
  title: string;
  description: string;
  tone?: "success" | "error";
};

export function StatusCard({
  title,
  description,
  tone = "success"
}: StatusCardProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border px-5 py-4 text-sm shadow-soft",
        tone === "success" &&
          "border-success/20 bg-success/10 text-charcoal",
        tone === "error" && "border-danger/20 bg-danger/10 text-charcoal"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "mt-0.5 rounded-full p-1.5",
            tone === "success" && "bg-success/15 text-success",
            tone === "error" && "bg-danger/15 text-danger"
          )}
        >
          {tone === "success" ? (
            <CheckCircleIcon className="h-4 w-4" />
          ) : (
            <WarningIcon className="h-4 w-4" />
          )}
        </div>
        <div>
          <p className="font-semibold">{title}</p>
          <p className="mt-1 leading-6 text-charcoal/75">{description}</p>
        </div>
      </div>
    </div>
  );
}
