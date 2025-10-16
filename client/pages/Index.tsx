import { HeroSection } from "@/components/safenet/HeroSection";
import { DashboardPreviewSection } from "@/components/safenet/DashboardPreviewSection";
import { ComplaintFormSection } from "@/components/safenet/ComplaintFormSection";
import { AboutB2GSection } from "@/components/safenet/AboutB2GSection";
import { ChatbotSection } from "@/components/safenet/ChatbotSection";
import { InsightsSection } from "@/components/safenet/InsightsSection";
import { AboutSection } from "@/components/safenet/AboutSection";

export default function Index() {
  return (
    <div>
      <div className="space-y-24 sm:space-y-28">
        <HeroSection />
        <DashboardPreviewSection />
        <ComplaintFormSection />
        <AboutB2GSection />
        <ChatbotSection />
        <InsightsSection />
        <AboutSection />
      </div>
    </div>
  );
}