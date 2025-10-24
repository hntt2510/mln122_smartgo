import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import MarketShareSection from "@/components/MarketShareSection";
import TheorySection from "@/components/TheorySection";
import MonopolyFeatures from "@/components/MonopolyFeatures";
import AnalysisSection from "@/components/AnalysisSection";
import ImpactAssessment from "@/components/ImpactAssessment";
import ConclusionSection from "@/components/ConclusionSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <HeroSection />
      <TimelineSection />
      <MarketShareSection />
      <TheorySection />
      <MonopolyFeatures />
      <AnalysisSection />
      <ImpactAssessment />
      <ConclusionSection />
      
      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-card/30">
        <div className="container mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 SmartGo Case Study - Phân tích theo lý thuyết Mác-Lênin
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Case study mô phỏng cho mục đích nghiên cứu và giảng dạy
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
