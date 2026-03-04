import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyQuoteButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button variant="hero" size="lg" asChild className="rounded-full shadow-xl">
        <a
          href="https://wa.me/919850879975?text=Hi%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20my%20interior%20design%20project."
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="hidden sm:inline">Get a Quote</span>
        </a>
      </Button>
    </div>
  );
};

export default StickyQuoteButton;
