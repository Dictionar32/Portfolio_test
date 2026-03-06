import SidebarNav from "../HEADER/SIDEBAR/SidebarNav";
import YuroAITools from "../HEADER/WIREFRAME/wirefrema";
import AIToolsSection from "@/components/HEADER/BOTTOM_FRAME/bottom";
import {
  BottomFrame,
  DashboardMain,
  DashboardShell,
  WireframeVerticalCard,
  WireframeContainer,
  YuroAIToolsWrapper,
} from "@/components/HEADER/BOTTOM_FRAME/styled-frame";
import HeroPage from "../HERO/hero";
import ACEBDesktop from "../ACEB/aceb";
import styled, { keyframes } from "styled-components";

// ─── Animations ───────────────────────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ─── Shared layout primitives ─────────────────────────────────────────────────
const ViewShell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  animation: ${fadeUp} 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
`;

// ─── About view ───────────────────────────────────────────────────────────────
const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;
const AboutCard = styled.div<{ $span?: boolean }>`
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  padding: 20px;
  grid-column: ${p => p.$span ? "1 / -1" : "auto"};
`;
const StatNumber = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 36px;
  font-weight: 700;
  color: #f0f0f0;
  letter-spacing: -0.03em;
  line-height: 1;
`;
const StatLabel = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 11px;
  color: #555;
  margin-top: 6px;
`;
const SkillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;
const SkillPill = styled.span`
  font-family: 'Poppins', sans-serif;
  font-size: 10px;
  color: #888;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 99px;
  padding: 3px 10px;
`;
const SectionHeading = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 11px;
  font-weight: 600;
  color: #444;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

const STATS = [
  { number: "7+", label: "Years of experience" },
  { number: "80+", label: "Projects delivered" },
  { number: "30%", label: "Avg. conversion lift" },
  { number: "20+", label: "Happy clients" },
];

const SKILLS = [
  "Mobile App Design", "Web Design", "UI/UX", "Framer Dev",
  "Design System", "Prototyping", "Brand Identity", "Icon Design",
  "Fintech", "Web3", "Crypto", "AI Products",
];

const AboutView = () => (
  <ViewShell>
    <YuroAIToolsWrapper>
      <WireframeContainer>
        <SectionHeading>At a glance</SectionHeading>
        <AboutGrid>
          {STATS.map(s => (
            <AboutCard key={s.label}>
              <StatNumber>{s.number}</StatNumber>
              <StatLabel>{s.label}</StatLabel>
            </AboutCard>
          ))}
        </AboutGrid>
        <AboutCard $span style={{ marginTop: 4 }}>
          <SectionHeading>Expertise</SectionHeading>
          <SkillRow>
            {SKILLS.map(s => <SkillPill key={s}>{s}</SkillPill>)}
          </SkillRow>
        </AboutCard>
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </ViewShell>
);

// ─── Pricing view ─────────────────────────────────────────────────────────────
const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
`;
const PricingCard = styled.div<{ $featured?: boolean }>`
  background: ${p => p.$featured ? "rgba(255,255,255,0.05)" : "#111111"};
  border: 1px solid ${p => p.$featured ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.06)"};
  border-radius: 6px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const PricingName = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 11px;
  color: #555;
  font-weight: 500;
`;
const PricingPrice = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #f0f0f0;
  letter-spacing: -0.03em;
  line-height: 1;
`;
const PricingDesc = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 10px;
  color: #444;
  line-height: 1.5;
`;
const PricingFeature = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 10px;
  color: #666;
  padding: 4px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  &:last-child { border-bottom: none; }
`;

const PLANS = [
  {
    name: "Landing Page",
    price: "$1,000",
    desc: "Single page, pixel-perfect design",
    features: ["1 page design", "Responsive", "2 revisions", "Figma file included"],
    featured: false,
  },
  {
    name: "Multi-page",
    price: "$2,000",
    desc: "Up to 7 pages for your product",
    features: ["Up to 7 pages", "Design system", "3 revisions", "Figma + prototype"],
    featured: true,
  },
  {
    name: "End-to-end App",
    price: "$4,000+",
    desc: "Full product design from scratch",
    features: ["Unlimited screens", "Full design system", "Unlimited revisions", "Handoff support"],
    featured: false,
  },
];

const PricingView = () => (
  <ViewShell>
    <YuroAIToolsWrapper>
      <WireframeContainer>
        <SectionHeading>Pricing plans</SectionHeading>
        <PricingGrid>
          {PLANS.map(p => (
            <PricingCard key={p.name} $featured={p.featured}>
              <PricingName>{p.name}</PricingName>
              <PricingPrice>{p.price}</PricingPrice>
              <PricingDesc>{p.desc}</PricingDesc>
              <div>
                {p.features.map(f => <PricingFeature key={f}>{f}</PricingFeature>)}
              </div>
            </PricingCard>
          ))}
        </PricingGrid>
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </ViewShell>
);

// ─── Templates view ───────────────────────────────────────────────────────────
const TemplatesView = () => (
  <ViewShell>
    <YuroAIToolsWrapper style={{ padding: "12px" }}>
      <WireframeContainer style={{ minHeight: "auto", padding: 0, border: "none", background: "transparent" }}>
        <BottomFrame style={{ padding: 0, background: "transparent" }}>
          <WireframeVerticalCard>
            <HeroPage />
          </WireframeVerticalCard>
        </BottomFrame>
      </WireframeContainer>
    </YuroAIToolsWrapper>
    <YuroAIToolsWrapper style={{ padding: "12px" }}>
      <WireframeContainer style={{ minHeight: "auto", padding: 0, border: "none", background: "transparent" }}>
        <BottomFrame style={{ padding: 0, background: "transparent" }}>
          <WireframeVerticalCard>
            <ACEBDesktop />
          </WireframeVerticalCard>
        </BottomFrame>
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </ViewShell>
);

// ─── FAQ view ─────────────────────────────────────────────────────────────────
const FaqItem = styled.div`
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding: 16px 0;
  &:first-child { padding-top: 0; }
  &:last-child { border-bottom: none; }
`;
const FaqQ = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: #d0d0d0;
  margin-bottom: 6px;
`;
const FaqA = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 11px;
  color: #555;
  line-height: 1.6;
`;

const FAQS = [
  {
    q: "What's your typical timeline?",
    a: "Landing pages take 5–7 days. Multi-page projects 2–3 weeks. End-to-end app design 4–8 weeks depending on scope.",
  },
  {
    q: "Do you also handle development?",
    a: "I focus on design, but I offer Framer development for landing pages. For full dev, I can recommend trusted partners.",
  },
  {
    q: "What tools do you use?",
    a: "Figma for all design work, Framer for web development, Protopie for advanced prototyping, and Lottie for animations.",
  },
  {
    q: "How does payment work?",
    a: "50% upfront to start, 50% on final delivery. I accept bank transfer and Wise for international clients.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes, most of my clients are international. I'm comfortable with async communication across timezones.",
  },
];

const FaqView = () => (
  <ViewShell>
    <YuroAIToolsWrapper>
      <WireframeContainer>
        <SectionHeading>Frequently asked</SectionHeading>
        {FAQS.map(item => (
          <FaqItem key={item.q}>
            <FaqQ>{item.q}</FaqQ>
            <FaqA>{item.a}</FaqA>
          </FaqItem>
        ))}
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </ViewShell>
);

// ─── Projects view (default) ──────────────────────────────────────────────────
const ProjectsView = () => (
  <ViewShell>
    <YuroAIToolsWrapper>
      <WireframeContainer>
        <DashboardShell>
          <SidebarNav />
          <DashboardMain>
            <YuroAITools />
            <BottomFrame>
              <AIToolsSection />
            </BottomFrame>
          </DashboardMain>
        </DashboardShell>
      </WireframeContainer>
    </YuroAIToolsWrapper>
  </ViewShell>
);

// ─── Main export ──────────────────────────────────────────────────────────────
const Wireframe = ({ view = "Projects" }: { view?: string }) => {
  switch (view) {
    case "About":     return <AboutView />;
    case "Pricing":   return <PricingView />;
    case "Templates": return <TemplatesView />;
    case "FAQ":       return <FaqView />;
    default:          return <ProjectsView />;
  }
};

export default Wireframe;