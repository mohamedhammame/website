import { Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function FloatingCTA() {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <>
      {/* Floating CTA - Mobile Only */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 md:hidden">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/212663708108?text=Bonjour,%20je%20souhaite%20obtenir%20un%20devis"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </a>

        {/* Phone Button */}
        <a
          href="tel:+212663708108"
          className="w-14 h-14 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110 text-foreground"
        >
          <Phone className="w-6 h-6" />
        </a>
      </div>

      {/* Desktop Sticky Header - Phone Bar */}
      <div className="hidden md:block fixed top-0 left-0 right-0 bg-secondary text-secondary-foreground py-2 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span className="text-sm font-medium">Besoin d'aide ? Appelez-nous</span>
          </div>
          <a href="tel:+212663708108" className="font-semibold hover:underline">
            06 63 70 81 08
          </a>
        </div>
      </div>

      {/* Add padding to body to account for sticky header */}
      <style>{`
        body {
          padding-top: 2rem;
        }
        @media (max-width: 768px) {
          body {
            padding-top: 0;
          }
        }
      `}</style>
    </>
  );
}
