import { Hero } from "@/components/sections/hero";
import { MissionProfile } from "@/components/sections/mission-profile";
import { AiWorkflow } from "@/components/sections/ai-workflow";
import { ContactChannel } from "@/components/sections/contact-channel";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionProfile />
      <AiWorkflow />
      <ContactChannel />
    </>
  );
}
