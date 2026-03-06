"use client";
import styled, { keyframes } from "styled-components";

/* =========================================================
   KEYFRAMES
========================================================= */
export const floatY = keyframes({
  "0%, 100%": { transform: "translateY(0)" },
  "50%":      { transform: "translateY(-0.75rem)" },
});

export const fadeUp = keyframes({
  from: { opacity: 0, transform: "translateY(1.25rem)" },
  to:   { opacity: 1, transform: "translateY(0)" },
});

export const fadeIn = keyframes({
  from: { opacity: 0 },
  to:   { opacity: 1 },
});

export const shimmer = keyframes({
  "0%":   { backgroundPosition: "-200% center" },
  "100%": { backgroundPosition: "200% center" },
});

/* =========================================================
   HERO SECTION
========================================================= */
export const HeroSection = styled.section({
  position:   "relative",
  width:      "100%",
  minHeight:  "100svh",
  background: "#0a0a0a",
  overflow:   "hidden",
  display:    "flex",
  flexDirection: "column",
  alignItems: "center",
});

/* =========================================================
   NAV
========================================================= */
export const Nav = styled.header({
  position:       "fixed",
  insetBlockStart: 0,
  insetInline:    0,
  zIndex:         100,
  display:        "flex",
  alignItems:     "center",
  justifyContent: "space-between",
  height:         "clamp(48px, 5vw, 64px)",
  paddingInline:  "clamp(20px, 5vw, 48px)",
  background:     "rgba(10,10,10,0.85)",
  backdropFilter: "blur(20px)",
  borderBottom:   "1px solid rgba(255,255,255,0.05)",
  animation:      `${fadeIn.getName()} 0.5s ease both`,
});

export const Logo = styled.a({
  display:        "flex",
  alignItems:     "center",
  gap:            "6px",
  textDecoration: "none",
  flexShrink:     0,
});

export const LogoIcon = styled.div({
  width:        "20px",
  height:       "20px",
  borderRadius: "6px",
  background:   "#FF6E6E",
  display:      "flex",
  alignItems:   "center",
  justifyContent: "center",
  flexShrink:   0,
});

export const LogoWordmark = styled.span({
  fontFamily:    "'Poppins', sans-serif",
  fontWeight:    700,
  fontSize:      "clamp(14px, 1.5vw, 16px)",
  lineHeight:    1,
  color:         "#FAFAFA",
  letterSpacing: "-0.02em",
  whiteSpace:    "nowrap",
  "& > span":    { color: "#FF6E6E" },
});

export const NavLinks = styled.nav({
  display:    "flex",
  alignItems: "center",
  gap:        "clamp(16px, 2vw, 32px)",
  "@media (max-width: 768px)": { display: "none" },
});

type NavLinkVariant = "default" | "bold" | "active";
export const NavLink = styled.a<{ variant?: NavLinkVariant }>(
  {
    fontFamily:     "'Poppins', sans-serif",
    fontSize:       "clamp(12px, 1.2vw, 13px)",
    lineHeight:     1.5,
    color:          "#FAFAFA",
    textDecoration: "none",
    cursor:         "pointer",
    whiteSpace:     "nowrap",
    transition:     "opacity 150ms ease, color 150ms ease",
  },
  ({ variant = "default" }) =>
    variant === "bold"   ? { fontWeight: 700, opacity: 1 } :
    variant === "active" ? { fontWeight: 600, color: "#FF6E6E", opacity: 1 } :
                           { fontWeight: 400, opacity: 0.6, "&:hover": { opacity: 1 } },
);

export const NavCTA = styled.button({
  display:      "flex",
  alignItems:   "center",
  gap:          "6px",
  padding:      "6px 12px",
  background:   "rgba(255,255,255,0.08)",
  border:       "1px solid rgba(255,255,255,0.12)",
  borderRadius: "999px",
  cursor:       "pointer",
  flexShrink:   0,
  transition:   "background 150ms ease",
  "&:hover":    { background: "rgba(255,255,255,0.14)" },
});

export const FlagIcon = styled.img({
  width:        "16px",
  height:       "16px",
  borderRadius: "9999px",
  objectFit:    "cover",
  flexShrink:   0,
});

export const ChevronIcon = styled.img({
  width:      "12px",
  height:     "12px",
  filter:     "invert(1)",
  opacity:    0.7,
  flexShrink: 0,
});

/* =========================================================
   DIAGONAL LINES
========================================================= */
export const DiagonalLines = styled.div({
  position:      "absolute",
  inset:         "-20%",
  pointerEvents: "none",
  zIndex:        0,
  backgroundImage: `repeating-linear-gradient(
    -18deg,
    transparent,
    transparent 28px,
    rgba(255,255,255,0.018) 28px,
    rgba(255,255,255,0.018) calc(28px + 1px)
  )`,
});

/* =========================================================
   FAN GROUP & CARDS
========================================================= */
export const FanGroup = styled.div({
  position: "absolute",
  width:    "clamp(320px, 75vw, 900px)",
  height:   "clamp(180px, 35vw, 380px)",
  left:     "50%",
  top:      "clamp(48px, 5vw, 64px)",
  transform: "translateX(-50%)",
  zIndex:   2,
});

const FanCardBase = styled.div({
  position:     "absolute",
  width:        "clamp(60px, 8vw, 120px)",
  height:       "clamp(78px, 10.4vw, 156px)",
  borderRadius: "clamp(8px, 1vw, 14px)",
  overflow:     "hidden",
  background:   "linear-gradient(160deg, #2a2a2a 0%, #1a1a1a 100%)",
  border:       "1px solid rgba(255,255,255,0.10)",
  boxShadow:    "0 8px 32px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.4)",
  transition:   "transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 350ms ease",
  cursor:       "pointer",
  "& img":      {
    width:      "100%",
    height:     "100%",
    objectFit:  "contain",
    padding:    "4px",
  },
  "&:hover":    {
    boxShadow: "0 16px 48px rgba(0,0,0,0.8), 0 4px 12px rgba(255,110,110,0.2)",
    zIndex:    20,
  },
});

export const FanCardCenter = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px))",
  top:       0,
  zIndex:    9,
  background: "linear-gradient(160deg, #323232 0%, #1e1e1e 100%)",
  border:    "1px solid rgba(255,255,255,0.18)",
  animation: `${floatY.getName()} 4s ease-in-out infinite`,
  "&:hover": { transform: "scale(1.08)" },
});

export const FanCardL1 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) - clamp(55px, 7.5vw, 112px))",
  top:       "clamp(2px, 0.4vw, 6px)",
  transform: "matrix(-0.97, 0.26, 0.26, 0.97, 0, 0)",
  zIndex:    8,
  "&:hover": { transform: "matrix(-0.97, 0.26, 0.26, 0.97, 0, 0) scale(1.08)" },
});
export const FanCardL2 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) - clamp(108px, 14vw, 210px))",
  top:       "clamp(18px, 2.5vw, 40px)",
  transform: "matrix(-0.84, 0.54, 0.54, 0.84, 0, 0)",
  zIndex:    7,
  "&:hover": { transform: "matrix(-0.84, 0.54, 0.54, 0.84, 0, 0) scale(1.08)" },
});
export const FanCardL3 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) - clamp(155px, 20vw, 295px))",
  top:       "clamp(50px, 6.5vw, 100px)",
  transform: "matrix(-0.67, 0.74, 0.74, 0.67, 0, 0)",
  zIndex:    6,
  "&:hover": { transform: "matrix(-0.67, 0.74, 0.74, 0.67, 0, 0) scale(1.08)" },
});
export const FanCardL4 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) - clamp(185px, 24vw, 340px))",
  top:       "clamp(85px, 11vw, 155px)",
  transform: "matrix(-0.42, 0.91, 0.91, 0.42, 0, 0)",
  zIndex:    5,
  "&:hover": { transform: "matrix(-0.42, 0.91, 0.91, 0.42, 0, 0) scale(1.08)" },
});
export const FanCardR1 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) + clamp(40px, 5.5vw, 82px))",
  top:       "clamp(2px, 0.4vw, 6px)",
  transform: "rotate(15deg)",
  zIndex:    8,
  "&:hover": { transform: "rotate(15deg) scale(1.08)" },
});
export const FanCardR2 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) + clamp(88px, 11.5vw, 172px))",
  top:       "clamp(18px, 2.5vw, 40px)",
  transform: "rotate(33deg)",
  zIndex:    7,
  "&:hover": { transform: "rotate(33deg) scale(1.08)" },
});
export const FanCardR3 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) + clamp(130px, 17vw, 250px))",
  top:       "clamp(50px, 6.5vw, 100px)",
  transform: "rotate(48deg)",
  zIndex:    6,
  "&:hover": { transform: "rotate(48deg) scale(1.08)" },
});
export const FanCardR4 = styled(FanCardBase)({
  left:      "calc(50% - clamp(30px, 4vw, 60px) + clamp(158px, 21vw, 305px))",
  top:       "clamp(85px, 11vw, 155px)",
  transform: "rotate(65deg)",
  zIndex:    5,
  "&:hover": { transform: "rotate(65deg) scale(1.08)" },
});

/* =========================================================
   HERO CONTENT
========================================================= */
export const HeroContent = styled.div({
  position:      "relative",
  zIndex:        10,
  width:         "100%",
  maxWidth:      "680px",
  marginInline:  "auto",
  padding:       "clamp(220px, 38svh, 340px) 1.5rem 4rem",
  display:       "flex",
  flexDirection: "column",
  alignItems:    "center",
  gap:           "20px",
  animation:     `${fadeUp.getName()} 0.6s ease 0.2s both`,
  "@media (max-width: 640px)": {
    padding:       "200px 1.25rem 3rem",
    maxWidth:      "100%",
  },
});

export const BadgeWrapper = styled.div({
  display:      "inline-flex",
  alignItems:   "center",
  gap:          "8px",
  padding:      "4px 14px 4px 4px",
  background:   "#1e1e1e",
  border:       "1px solid rgba(255,255,255,0.1)",
  borderRadius: "999px",
  cursor:       "default",
});

export const BadgeNewPill = styled.span({
  display:        "inline-flex",
  alignItems:     "center",
  justifyContent: "center",
  padding:        "2px 10px",
  background:     "linear-gradient(100.48deg, #FF6E6E -0.69%, #252396 111.07%)",
  borderRadius:   "999px",
  fontFamily:     "'Poppins', sans-serif",
  fontWeight:     600,
  fontSize:       "10px",
  letterSpacing:  "0.04em",
  color:          "#FFFFFF",
  whiteSpace:     "nowrap",
  textTransform:  "uppercase",
});

export const BadgeLabel = styled.span({
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 400,
  fontSize:   "12px",
  color:      "rgba(255,255,255,0.75)",
  whiteSpace: "nowrap",
});

export const HeroTexts = styled.div({
  display:       "flex",
  flexDirection: "column",
  alignItems:    "center",
  gap:           "12px",
  width:         "100%",
});

export const HeroHeadline = styled.h1({
  fontFamily:  "'Poppins', sans-serif",
  fontWeight:  700,
  fontSize:    "clamp(28px, 5vw, 52px)",
  lineHeight:  1.15,
  textAlign:   "center",
  color:       "#FFFFFF",
  margin:      0,
  letterSpacing: "-0.02em",
});

export const HeroAccent = styled.span({
  background:            "linear-gradient(90deg, #FF6E6E, #FF9E6E, #FF6E6E)",
  backgroundSize:        "200% auto",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor:  "transparent",
  backgroundClip:       "text",
  animation:            `${shimmer.getName()} 4s linear infinite`,
});

export const HeroSubtitle = styled.p({
  fontFamily: "'Poppins', sans-serif",
  fontWeight: 400,
  fontSize:   "clamp(13px, 1.5vw, 15px)",
  lineHeight: 1.65,
  textAlign:  "center",
  color:      "rgba(255,255,255,0.5)",
  margin:     0,
  maxWidth:   "48ch",
});

export const CTARow = styled.div({
  display:    "flex",
  alignItems: "center",
  gap:        "12px",
  flexWrap:   "wrap",
  justifyContent: "center",
});

export const CTAButton = styled.button({
  display:        "inline-flex",
  alignItems:     "center",
  justifyContent: "center",
  gap:            "8px",
  padding:        "12px 28px",
  background:     "#FF6E6E",
  borderRadius:   "999px",
  border:         "none",
  cursor:         "pointer",
  fontFamily:     "'Poppins', sans-serif",
  fontWeight:     600,
  fontSize:       "14px",
  letterSpacing:  "0.01em",
  color:          "#FFFFFF",
  whiteSpace:     "nowrap",
  transition:     "transform 150ms ease, box-shadow 150ms ease, background 150ms ease",
  "&:hover":      { transform: "translateY(-2px)", boxShadow: "0 8px 28px rgba(255,110,110,0.45)", background: "#ff5a5a" },
  "&:active":     { transform: "translateY(0)" },
});

export const CTAButtonSecondary = styled.button({
  display:        "inline-flex",
  alignItems:     "center",
  justifyContent: "center",
  gap:            "8px",
  padding:        "11px 28px",
  background:     "transparent",
  borderRadius:   "999px",
  border:         "1px solid rgba(255,255,255,0.15)",
  cursor:         "pointer",
  fontFamily:     "'Poppins', sans-serif",
  fontWeight:     500,
  fontSize:       "14px",
  letterSpacing:  "0.01em",
  color:          "rgba(255,255,255,0.8)",
  whiteSpace:     "nowrap",
  transition:     "border-color 150ms ease, color 150ms ease, transform 150ms ease",
  "&:hover":      { borderColor: "rgba(255,255,255,0.4)", color: "#fff", transform: "translateY(-2px)" },
  "&:active":     { transform: "translateY(0)" },
});

export const CTAIcon = styled.span({
  fontSize:   "14px",
  lineHeight: 1,
  flexShrink: 0,
});

/* =========================================================
   WIREFRAME CARD (decorative bottom)
========================================================= */
export const WireframeCard = styled.div({
  position:      "absolute",
  bottom:        0,
  left:          "50%",
  transform:     "translateX(-50%)",
  width:         "min(900px, 90vw)",
  height:        "180px",
  background:    "linear-gradient(180deg, transparent 0%, rgba(255,110,110,0.03) 100%)",
  border:        "1px solid rgba(255,255,255,0.04)",
  borderBottom:  "none",
  borderRadius:  "12px 12px 0 0",
  pointerEvents: "none",
});
