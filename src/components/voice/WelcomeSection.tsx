import { MicIcon } from "lucide-react";
import PageHero from "../PageHero";

function WelcomeSection() {
  return (
    <PageHero
      badge="Voice Assistant Ready"
      title="AI Voice Assistant"
      description="Talk to your AI dental assistant using natural voice commands. Get instant advice and professional guidance."
      visual={<MicIcon className="size-14 text-primary" />}
    />
  );
}
export default WelcomeSection;
