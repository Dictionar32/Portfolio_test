"use client";

import { useState } from "react";
import {
  GlobalStyle,
  PageWrapper,
  BgBase, GlowCenter, GlowLeft, GlowRight, Grain,
  BokehDot,
  Nav, Logo, LogoIcon, LogoWordmark,
  NavLinks, NavLink, NavCTA, NavFlag, NavChevron,
  HeroSection,
  FanGroup, FanGroundGlow, FanCard,
  HeroContent, BadgeWrapper, BadgePill, BadgeLabel,
  HeroHeadline, HeroSubtitle,
  CTAButton, CTAIcon,
  WireframeCard, WireframeCorner, WireframeHLine, WireframeVLine,
  CharImgWrap, CharImg,
} from "./styles";

/* =========================================================
   DATA
========================================================= */
const CARDS = [
  { tilt: -36, left: "2%",    bottom: "10px", size: "120px", delay: 0,   zIndex: 1 },
  { tilt: -24, left: "9%",    bottom: "30px", size: "148px", delay: 0.4, zIndex: 2 },
  { tilt: -13, left: "18%",   bottom: "60px", size: "168px", delay: 0.6, zIndex: 3 },
  { tilt:  -5, left: "28%",   bottom: "85px", size: "182px", delay: 0.2, zIndex: 4 },
  { tilt:   0, left: "37.5%", bottom: "98px", size: "196px", delay: 0,   zIndex: 5, isCenter: true },
  { tilt:   5, left: "52%",   bottom: "85px", size: "182px", delay: 0.3, zIndex: 4 },
  { tilt:  13, left: "61%",   bottom: "60px", size: "168px", delay: 0.5, zIndex: 3 },
  { tilt:  24, left: "70.5%", bottom: "30px", size: "148px", delay: 0.7, zIndex: 2 },
  { tilt:  36, left: "78%",   bottom: "10px", size: "120px", delay: 0.1, zIndex: 1 },
];

const BOKEH_DOTS: {
  x: string; y: string; r: number; op: number;
  anim: "bokeh1" | "bokeh2"; dur: number; delay: number;
}[] = [
  { x: "8%",  y: "35%", r: 18, op: 0.35, anim: "bokeh1", dur: 5.5, delay: 0 },
  { x: "14%", y: "55%", r: 10, op: 0.25, anim: "bokeh2", dur: 4.2, delay: 1 },
  { x: "85%", y: "30%", r: 22, op: 0.3,  anim: "bokeh1", dur: 6,   delay: 0.7 },
  { x: "78%", y: "58%", r: 12, op: 0.2,  anim: "bokeh2", dur: 4.8, delay: 1.5 },
  { x: "50%", y: "18%", r: 8,  op: 0.18, anim: "bokeh2", dur: 5,   delay: 2 },
  { x: "22%", y: "72%", r: 14, op: 0.22, anim: "bokeh1", dur: 5.2, delay: 0.3 },
  { x: "68%", y: "68%", r: 16, op: 0.28, anim: "bokeh2", dur: 4.5, delay: 1.2 },
];

const CHAR_IMAGES = [
  "/mobile-v2/char-bag-orange.png",
  "/mobile-v2/char-engineer-yellow.png",
  "/mobile-v2/char-hoodie-blue.png",
  "/mobile-v2/char-hoodie-orange.png",
  "/mobile-v2/char-jacket-yellow-black-alt.png",
  "/mobile-v2/char-jacket-yellow-black.png",
  "/mobile-v2/char-suit-orange-tie.png",
  "/mobile-v2/char-suit-yellow-tie.png",
  "/mobile-v2/char-tactical-orange.png",
];

/* =========================================================
   CARD CONTENT
========================================================= */
function CardContent({ index }: { index: number }) {
  return (
    <CharImgWrap>
      <CharImg src={CHAR_IMAGES[index]} alt="" draggable={false} />
    </CharImgWrap>
  );
}

/* =========================================================
   PAGE COMPONENT
========================================================= */
export default function HeroPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <>
      <GlobalStyle />
      <PageWrapper>

        {/* ── Background ── */}
        <BgBase />
        <GlowCenter />
        <GlowLeft />
        <GlowRight />
        <Grain />

        {/* ── Bokeh ── */}
        {BOKEH_DOTS.map((d, i) => (
          <BokehDot
            key={i}
            $x={d.x}
            $y={d.y}
            $r={d.r}
            $op={d.op}
            $anim={d.anim}
            $dur={d.dur}
            $delay={d.delay}
          />
        ))}

        {/* ── Nav ── */}
        <Nav>
          <Logo href="#">
            <LogoIcon src="/mobile-v2/icon-logo.png" alt="logo" />
            <LogoWordmark>Your<span>Site</span></LogoWordmark>
          </Logo>

          <NavLinks>
            {[
              { label: "Features", href: "/?view=Projects" },
              { label: "Pricing", href: "/?view=Pricing" },
              { label: "About", href: "/?view=About" },
              { label: "Blog", href: "/?view=Templates" },
            ].map((item, i) => (
              <NavLink key={item.label} href={item.href} $active={i === 0}>
                {item.label}
              </NavLink>
            ))}
          </NavLinks>

          <NavCTA>
            <NavFlag src="/mobile-v2/icon-flag-indonesia.png" alt="ID" />
            <NavChevron src="/mobile-v2/icon-chevron-down.png" alt="" />
          </NavCTA>
        </Nav>

        {/* ── Hero ── */}
        <HeroSection>

          {/* Fan cards */}
          <FanGroup>
            <FanGroundGlow />
            {CARDS.map((card, i) => {
              const dur = 3.5 + (i % 3) * 0.6;
              return (
                <FanCard
                  key={i}
                  $left={card.left}
                  $bottom={card.bottom}
                  $size={card.size}
                  $cardIndex={i}
                  $zIndex={card.zIndex}
                  $isCenter={!!card.isCenter}
                  $hovered={hoveredCard === i}
                  $dur={dur}
                  $delay={card.delay}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <CardContent index={i} />
                </FanCard>
              );
            })}
          </FanGroup>

          {/* Text + CTA */}
          <HeroContent>
            <BadgeWrapper>
              <BadgePill>NEW</BadgePill>
              <BadgeLabel>We launched Storytelling</BadgeLabel>
            </BadgeWrapper>

            <HeroHeadline>Transform How You Work and Learn with AI-Powered Tools</HeroHeadline>

            <HeroSubtitle>
              Our AI tools help you boost productivity and build your personal brand to achieve more in less time.
            </HeroSubtitle>

            <CTAButton>
              Get Started Now
              <CTAIcon src="/mobile-v2/icon-arrow-circle-up-right.png" alt="" />
            </CTAButton>
          </HeroContent>

          {/* Wireframe decoration */}
          <WireframeCard>
            <WireframeCorner $pos="tl" />
            <WireframeCorner $pos="tr" />
            <WireframeHLine $y={33} />
            <WireframeHLine $y={66} />
            <WireframeVLine $x={25} />
            <WireframeVLine $x={50} />
            <WireframeVLine $x={75} />
          </WireframeCard>

        </HeroSection>
      </PageWrapper>
    </>
  );
}
