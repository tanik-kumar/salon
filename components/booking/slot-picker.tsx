import { cn } from "@/lib/utils";

type SlotPickerProps = {
  slots: Array<{
    slot: string;
    disabled: boolean;
    reason: string;
  }>;
  selectedSlot: string;
  onSelect: (slot: string) => void;
};

export function SlotPicker({ slots, selectedSlot, onSelect }: SlotPickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {slots.map((slotItem) => (
        <button
          key={slotItem.slot}
          type="button"
          disabled={slotItem.disabled}
          aria-pressed={selectedSlot === slotItem.slot}
          onClick={() => onSelect(slotItem.slot)}
          className={cn(
            "rounded-2xl border px-4 py-3 text-left shadow-soft",
            slotItem.disabled &&
              "cursor-not-allowed border-line/70 bg-muted/45 text-charcoal/38",
            !slotItem.disabled && "border-line/80 bg-white hover:-translate-y-0.5 hover:border-gold/55",
            selectedSlot === slotItem.slot &&
              "border-gold bg-accent/45 text-charcoal shadow-glow"
          )}
        >
          <p className="text-sm font-semibold">{slotItem.slot}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal/52">
            {slotItem.reason}
          </p>
        </button>
      ))}
    </div>
  );
}
