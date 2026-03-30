import { MessageCircleIcon } from "@/components/ui/icons";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full border border-success/20 bg-success px-4 py-3 text-sm font-medium text-white shadow-card hover:-translate-y-0.5"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircleIcon className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
