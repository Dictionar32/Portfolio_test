"use client";
import { useState } from "react";
import {
  MobilePage,
  MobileHeader,
  Brand,
  Chip,
  ChipDot,
  MenuButton,
  TopGuideLeft,
  TopGuideRight,
  HeroSection,
  Headline,
  ProjectButton,
  ProjectAvatar,
  ProjectText,
  ProjectIcon,
  TagsBlock,
  TagRow,
  Tag,
  LogosBlock,
  LogoRow,
  Logo,
  MorePill,
  SectionDivider,
  WallSection,
  WallTitle,
  TestimonialCard,
  Quote,
  Author,
  AuthorAvatar,
  AuthorMeta,
  AuthorName,
  AuthorRole,
  Dots,
  DotActive,
  PreviewStack,
  PreviewCard,
  PreviewImageDark,
  PreviewImageWireframe,
} from "./styled-mobile-navbar";
import styled, { keyframes } from "styled-components";
import { SITE_CONFIG } from "@/site-config";

// ─── Drawer styles ────────────────────────────────────────────────────────────
const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Drawer = styled.div({
  position: "absolute",
  top: "70px",
  left: 0,
  right: 0,
  zIndex: 100,
  background: "rgba(18,18,18,0.97)",
  backdropFilter: "blur(12px)",
  borderBottom: "1px dashed rgba(62,62,62,0.95)",
  display: "flex",
  flexDirection: "column",
  padding: "8px 0",
  animation: `${slideDown.getName()} 0.2s ease both`,
});

const DrawerItem = styled.button<{ $active?: boolean }>(({ $active }) => ({
  width: "100%",
  padding: "13px 24px",
  background: "none",
  border: "none",
  textAlign: "left",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: $active ? 600 : 400,
  fontSize: "15px",
  lineHeight: "140%",
  color: $active ? "#f0f0f0" : "#666666",
  cursor: "pointer",
  transition: "color 0.15s",
  borderLeft: $active ? "2px solid #888888" : "2px solid transparent",
  "&:hover": { color: "#d0d0d0" },
}));

const DrawerOverlay = styled.div({
  position: "fixed",
  inset: 0,
  zIndex: 99,
});

// ─── About view ───────────────────────────────────────────────────────────────
const AboutSection = styled.section({
  padding: "33px 24px 0",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
});
const AboutParagraph = styled.p({
  margin: 0,
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "22px",
  lineHeight: "130%",
  color: "#e0e0e0",
  letterSpacing: "-0.02em",
});
const AboutCTA = styled.button({
  alignSelf: "flex-start",
  padding: "10px 20px",
  borderRadius: "100px",
  border: "1px dashed #5b5b5b",
  background: "radial-gradient(50% 50% at 50% 50%, #2b2b2b 0%, #343434 100%)",
  fontFamily: "'Switzer', sans-serif",
  fontSize: "13px",
  color: "#b8b8b8",
  cursor: "pointer",
});

// ─── Pricing view ─────────────────────────────────────────────────────────────
const PricingSection = styled.section({
  padding: "33px 24px 0",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
});
const PricingCard = styled.div({
  padding: "20px",
  border: "1px dashed rgba(62,62,62,0.95)",
  borderRadius: "4px",
  background: "radial-gradient(50% 50% at 50% 50%, #2b2b2b 0%, #343434 100%)",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});
const PricingName = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "11px",
  color: "#666",
  fontWeight: 400,
});
const PricingPrice = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "32px",
  fontWeight: 700,
  color: "#f0f0f0",
  letterSpacing: "-0.03em",
  lineHeight: 1,
});
const PricingDesc = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "12px",
  color: "#555",
  lineHeight: 1.5,
});

// ─── FAQ view ─────────────────────────────────────────────────────────────────
const FaqSection = styled.section({
  padding: "33px 24px 0",
  display: "flex",
  flexDirection: "column",
  gap: "0",
});
const FaqItem = styled.div({
  padding: "18px 0",
  borderBottom: "1px dashed rgba(62,62,62,0.95)",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
});
const FaqQ = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "15px",
  fontWeight: 500,
  color: "#d0d0d0",
});
const FaqA = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontSize: "13px",
  color: "#555",
  lineHeight: 1.6,
});

// ─── Data ─────────────────────────────────────────────────────────────────────
const MENU_ITEMS = ["Projects", "About", "Pricing", "Templates", "FAQ"];

const TAG_ROWS = [
  ["Mobile App Design", "UI/UX Design", "Brand Identity"],
  ["Framer Development", "Icon Design", "Product Design"],
];

const LOGO_ROWS = [
  [
    { src: "/logos/bibit.png",     alt: "Bibit" },
    { src: "/logos/stockbit.png",  alt: "Stockbit" },
    { src: "/logos/univus.png",    alt: "Univus" },
    { src: "/logos/regentech.png", alt: "Regentech" },
    { src: "/logos/ichef.png",     alt: "iChef" },
  ],
  [
    { src: "/logos/suites.png",    alt: "Suites" },
    { src: "/logos/kanu.png",      alt: "AKIN" },
    { src: "/logos/yuro.png",      alt: "Yuro" },
    { src: "/logos/kanu-group.png",alt: "Kanu" },
    { src: "/logos/validaze.png",  alt: "Validaze" },
  ],
];

const PLANS = [
  { name: "Landing Page", price: "$1,000", desc: "Single page, pixel-perfect design" },
  { name: "Multi-page",   price: "$2,000", desc: "Up to 7 pages for your product" },
  { name: "App Design",   price: "$4,000+", desc: "Full end-to-end product design" },
];

const FAQS = [
  { q: "What's your typical timeline?",    a: "Landing pages 5–7 days. Multi-page 2–3 weeks. Full app 4–8 weeks." },
  { q: "Do you also handle development?",  a: "I focus on design, but offer Framer development for landing pages." },
  { q: "What tools do you use?",           a: "Figma for design, Framer for web dev, Protopie for prototyping." },
  { q: "How does payment work?",           a: "50% upfront to start, 50% on final delivery." },
  { q: "Do you work internationally?",     a: "Yes, most of my clients are international. Async-friendly." },
];

// ─── Main component ───────────────────────────────────────────────────────────
const MobileNavbar = () => {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [activeView, setActiveView]   = useState("Projects");
  const [projectActive, setProjectActive] = useState(false);

  const handleMenuSelect = (item: string) => {
    setActiveView(item);
    setMenuOpen(false);
  };

  const handleCTA = () => {
    setProjectActive(true);
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(SITE_CONFIG.contactSubject)}`;
    setTimeout(() => setProjectActive(false), 2000);
  };

  return (
    <MobilePage>
      <MobileHeader>
        <Brand>ARJ</Brand>

        {SITE_CONFIG.showAvailabilityBadge && (
          <Chip>
            <ChipDot />
            <span>{SITE_CONFIG.availabilityBadge}</span>
          </Chip>
        )}

        <MenuButton
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          type="button"
          onClick={() => setMenuOpen(prev => !prev)}
        >
          <span /><span /><span />
        </MenuButton>

        <TopGuideLeft />
        <TopGuideRight />

        {/* Drawer */}
        {menuOpen && (
          <>
            <DrawerOverlay onClick={() => setMenuOpen(false)} />
            <Drawer role="navigation" aria-label="Main navigation">
              {MENU_ITEMS.map(item => (
                <DrawerItem
                  key={item}
                  $active={activeView === item}
                  onClick={() => handleMenuSelect(item)}
                >
                  {item}
                </DrawerItem>
              ))}
            </Drawer>
          </>
        )}
      </MobileHeader>

      {/* ── Projects / Templates view ── */}
      {(activeView === "Projects" || activeView === "Templates") && (
        <>
          <HeroSection>
            <Headline>
              Mobile + Website Designer for AI, Stocks, Crypto and Web3 Products.
            </Headline>

            <ProjectButton
              type="button"
              $active={projectActive}
              onClick={handleCTA}
            >
              <ProjectAvatar />
              <ProjectText $active={projectActive}>
                {projectActive ? "Opening..." : "Start a project"}
              </ProjectText>
              <ProjectIcon $active={projectActive} />
            </ProjectButton>

            <TagsBlock>
              {TAG_ROWS.map((row) => (
                <TagRow key={row.join("-")}>
                  {row.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                </TagRow>
              ))}
            </TagsBlock>

            <LogosBlock>
              {LOGO_ROWS.map((row, rowIndex) => (
                <LogoRow key={`logo-row-${rowIndex}`}>
                  {row.map((logo) => (
                    <Logo key={logo.alt} $src={logo.src} aria-label={logo.alt} />
                  ))}
                  {rowIndex === 1 && <MorePill>20+ more</MorePill>}
                </LogoRow>
              ))}
            </LogosBlock>
          </HeroSection>

          <SectionDivider />

          <WallSection>
            <WallTitle>Wall of love from people <span aria-hidden>{"❤️"}</span></WallTitle>
            <TestimonialCard>
              <Quote>Aan has excellent taste in visual design, his works will please your eyes at first sight.</Quote>
              <Author>
                <AuthorAvatar $src="/testimonials/feri-ardi.png" />
                <AuthorMeta>
                  <AuthorName>Feri Ardi</AuthorName>
                  <AuthorRole>Head of Design Stockbit & Bibit</AuthorRole>
                </AuthorMeta>
              </Author>
            </TestimonialCard>
            <Dots aria-hidden><DotActive /><span /><span /><span /><span /><span /></Dots>
          </WallSection>

          <SectionDivider />

          <PreviewStack>
            <PreviewCard><PreviewImageDark /></PreviewCard>
            <PreviewCard><PreviewImageWireframe /></PreviewCard>
            <PreviewCard><PreviewImageDark /></PreviewCard>
          </PreviewStack>
        </>
      )}

      {/* ── About view ── */}
      {activeView === "About" && (
        <AboutSection>
          <AboutParagraph>
            I began my design journey in 2017 as a freelance graphic and icon designer, and I
            now work as a Senior Product Designer at a unicorn fintech startup.
          </AboutParagraph>
          <AboutParagraph style={{ color: "#888", fontSize: "18px" }}>
            I work mostly across finance, crypto, stocks, and web3 products. For me, design is
            not just about looking good — it is about creating meaningful impact for users.
          </AboutParagraph>
          <AboutCTA onClick={handleCTA}>Start a project →</AboutCTA>
        </AboutSection>
      )}

      {/* ── Pricing view ── */}
      {activeView === "Pricing" && (
        <PricingSection>
          {PLANS.map(p => (
            <PricingCard key={p.name}>
              <PricingName>{p.name}</PricingName>
              <PricingPrice>{p.price}</PricingPrice>
              <PricingDesc>{p.desc}</PricingDesc>
            </PricingCard>
          ))}
          <AboutCTA onClick={handleCTA}>Start a project →</AboutCTA>
        </PricingSection>
      )}

      {/* ── FAQ view ── */}
      {activeView === "FAQ" && (
        <FaqSection>
          {FAQS.map(item => (
            <FaqItem key={item.q}>
              <FaqQ>{item.q}</FaqQ>
              <FaqA>{item.a}</FaqA>
            </FaqItem>
          ))}
        </FaqSection>
      )}
    </MobilePage>
  );
};

export default MobileNavbar;