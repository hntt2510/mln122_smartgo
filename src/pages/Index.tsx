import React from "react";
import HeroSection from "@/components/HeroSection";
import TimelineSection from "@/components/TimelineSection";
import MarketShareSection from "@/components/MarketShareSection";
import TheorySection from "@/components/TheorySection";
import MonopolyFeatures from "@/components/MonopolyFeatures";
import AnalysisSection from "@/components/AnalysisSection";
import ImpactAssessment from "@/components/ImpactAssessment";
import ConclusionSection from "@/components/ConclusionSection";
import QuizApp from "@/components/QuizApp";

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

      {/* Quiz Section (Section 5) */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Kiểm tra hiểu biết</h2>
            <p className="text-lg text-muted-foreground">10 câu hỏi trắc nghiệm về lý thuyết và tình huống SmartGo</p>
          </div>
          {/* QuizApp component */}
          <React.Suspense fallback={<div className="min-h-[300px] flex items-center justify-center text-gray-400">Đang tải quiz...</div>}>
            {/* @ts-ignore */}
            <QuizApp />
          </React.Suspense>
        </div>
      </section>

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
