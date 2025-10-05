import { MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

export default function FloatingButtons() {
  const [showChat, setShowChat] = useState(false);

  const whatsappNumber = "917756999108";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-button bottom-6 right-6 bg-[#25D366] text-white hover:bg-[#20BD5A]"
        aria-label="Chat on WhatsApp"
      >
        <Phone className="h-6 w-6" />
      </a>

      {/* Support Chat Button - Bottom Left */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="floating-button bottom-6 left-6 bg-primary text-primary-foreground"
        aria-label="Support Chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Simple Chat Modal */}
      {showChat && (
        <div className="fixed bottom-24 left-6 z-50 w-80 bg-card rounded-2xl shadow-2xl border border-border overflow-hidden animate-scale-in">
          <div className="bg-gradient-to-r from-primary to-primary-glow p-4 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                <h3 className="font-semibold">AquaBot Support</h3>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="text-primary-foreground/80 hover:text-primary-foreground"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm">
                Hi! 👋 I'm AquaBot. How can I help you with your pool or spa needs today?
              </p>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors text-sm">
                🏊 Pool Design Consultation
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors text-sm">
                💧 Fountain Installation
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors text-sm">
                🛠️ Maintenance Services
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center p-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-medium"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
