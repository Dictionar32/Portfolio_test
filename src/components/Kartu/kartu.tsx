"use client";
import Image from "next/image";
import {
  HeroSection,
  Nav, Logo, LogoIcon, LogoWordmark,
  NavLinks, NavLink, NavCTA,
  DiagonalLines,
  FanGroup,
  FanCardCenter, FanCardL1, FanCardL2, FanCardL3, FanCardL4,
  FanCardR1, FanCardR2, FanCardR3, FanCardR4,
  HeroContent,
  BadgeWrapper, BadgeNewPill, BadgeLabel,
  HeroTexts, HeroHeadline, HeroAccent, HeroSubtitle,
  CTARow, CTAButton, CTAButtonSecondary, CTAIcon,
  WireframeCard,
} from "./styled-kartu";

const CHARS = {
  center: "/mobile-v2/char-jacket-yellow-black.png",
  l1:     "/mobile-v2/char-suit-yellow-tie.png",
  l2:     "/mobile-v2/char-hoodie-orange.png",
  l3:     "/mobile-v2/char-engineer-yellow.png",
  l4:     "/mobile-v2/char-bag-orange.png",
  r1:     "/mobile-v2/char-suit-orange-tie.png",
  r2:     "/mobile-v2/char-hoodie-blue.png",
  r3:     "/mobile-v2/char-tactical-orange.png",
  r4:     "/mobile-v2/char-jacket-yellow-black-alt.png",
};

/* Inline SVG icons */
const IconArrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconPlay = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5.14v14l11-7-11-7z"/>
  </svg>
);
const LogoSVG = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
  </svg>
);
const ChevronDownSVG = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
    <path d="M6 9l6 6 6-6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function HeroPage() {
  return (
    <>
      <Nav>
        <Logo href="/">
          <LogoIcon><LogoSVG /></LogoIcon>
          <LogoWordmark>Atmo<span>.</span></LogoWordmark>
        </Logo>

        <NavLinks>
          <NavLink href="/?view=About">About</NavLink>
          <NavLink href="/?view=Projects" variant="bold">Atmo Intelligence</NavLink>
          <NavLink href="/?view=Projects">Blog</NavLink>
          <NavLink href="/?view=Templates">Learn</NavLink>
        </NavLinks>

        <NavCTA>
          {/* Indonesia flag inline */}
          <svg width="18" height="18" viewBox="0 0 24 24" style={{ borderRadius: "50%", overflow: "hidden" }}>
            <rect width="24" height="12" fill="#CE1126"/>
            <rect y="12" width="24" height="12" fill="white"/>
          </svg>
          <ChevronDownSVG />
        </NavCTA>
      </Nav>

      <HeroSection>
        <DiagonalLines />

        <FanGroup>
          <FanCardL4><Image src={CHARS.l4} alt="" fill sizes="120px" /></FanCardL4>
          <FanCardL3><Image src={CHARS.l3} alt="" fill sizes="120px" /></FanCardL3>
          <FanCardL2><Image src={CHARS.l2} alt="" fill sizes="120px" /></FanCardL2>
          <FanCardL1><Image src={CHARS.l1} alt="" fill sizes="120px" /></FanCardL1>
          <FanCardCenter><Image src={CHARS.center} alt="" fill sizes="120px" /></FanCardCenter>
          <FanCardR1><Image src={CHARS.r1} alt="" fill sizes="120px" /></FanCardR1>
          <FanCardR2><Image src={CHARS.r2} alt="" fill sizes="120px" /></FanCardR2>
          <FanCardR3><Image src={CHARS.r3} alt="" fill sizes="120px" /></FanCardR3>
          <FanCardR4><Image src={CHARS.r4} alt="" fill sizes="120px" /></FanCardR4>
        </FanGroup>

        <HeroContent>
          <BadgeWrapper>
            <BadgeNewPill>NEW</BadgeNewPill>
            <BadgeLabel>We launched Storytelling</BadgeLabel>
          </BadgeWrapper>

          <HeroTexts>
            <HeroHeadline>
              Transform How You Work and<br />
              Learn with{" "}
              <HeroAccent>AI&#8209;Powered Tools</HeroAccent>
            </HeroHeadline>
            <HeroSubtitle>
              Our AI tools help you boost productivity and build your personal brand
              to achieve more in less time.
            </HeroSubtitle>
          </HeroTexts>

          <CTARow>
            <CTAButtonSecondary>
              <CTAIcon><IconPlay /></CTAIcon>
              See live
            </CTAButtonSecondary>
            <CTAButton>
              Try Atmo
              <CTAIcon><IconArrow /></CTAIcon>
            </CTAButton>
          </CTARow>
        </HeroContent>

        <WireframeCard />
      </HeroSection>
    </>
  );
}
