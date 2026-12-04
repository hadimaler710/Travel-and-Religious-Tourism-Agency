import { motion } from "framer-motion";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { whatsappLink } from "@/lib/format";

export function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      className="group fixed bottom-5 right-4 z-[60] flex items-center gap-0 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.65)] sm:bottom-6 sm:right-6"
    >
      <span
        className="absolute inset-0 -z-10 rounded-full bg-[#25D366]"
        style={{ animation: "ping-soft 2.8s ease-out infinite" }}
        aria-hidden
      />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-500 group-hover:ml-2 group-hover:max-w-[10rem] group-hover:opacity-100">
        Chat with us
      </span>
    </motion.a>
  );
}
