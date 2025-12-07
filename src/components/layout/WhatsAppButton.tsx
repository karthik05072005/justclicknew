import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919380173329?text=Hello!%20I%20would%20like%20to%20book%20a%20photography%20session."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="text-background" fill="currentColor" />
    </a>
  );
};

export default WhatsAppButton;
