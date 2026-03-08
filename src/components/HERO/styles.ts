"use client";
import { FONT } from '@/fonts';
import styled, { createGlobalStyle } from "styled-components";

/* =========================================================
   GLOBAL + KEYFRAMES
   All @keyframes defined here as named strings so styled-components
   object syntax can reference them without interpolation errors.
========================================================= */
export const GlobalStyle = createGlobalStyle({
  "@import": "url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap')",
  "*": { boxSizing: "border-box", margin: 0, padding: 0 },

  "@keyframes fadeUp": {
    from: { opacity: 0, transform: "translateY(28px)" },
    to:   { opacity: 1, transform: "translateY(0)" },
  },
  "@keyframes fadeIn": {
    from: { opacity: 0 },
    to:   { opacity: 1 },
  },
  "@keyframes pulse": {
    "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
    "50%":      { opacity: "0.9",  transform: "scale(1.05)" },
  },
  "@keyframes bokeh1": {
    "0%, 100%": { transform: "translateY(0) scale(1)" },
    "50%":      { transform: "translateY(-18px) scale(1.15)" },
  },
  "@keyframes bokeh2": {
    "0%, 100%": { transform: "translateY(0) scale(1)" },
    "50%":      { transform: "translateY(-10px) scale(0.9)" },
  },
  // Per-card floatY — each bakes in the tilt angle
  "@keyframes floatY0": { "0%,100%": { transform: "rotate(-36deg) translateY(0)" }, "50%": { transform: "rotate(-36deg) translateY(-12px)" } },
  "@keyframes floatY1": { "0%,100%": { transform: "rotate(-24deg) translateY(0)" }, "50%": { transform: "rotate(-24deg) translateY(-12px)" } },
  "@keyframes floatY2": { "0%,100%": { transform: "rotate(-13deg) translateY(0)" }, "50%": { transform: "rotate(-13deg) translateY(-12px)" } },
  "@keyframes floatY3": { "0%,100%": { transform: "rotate(-5deg)  translateY(0)" }, "50%": { transform: "rotate(-5deg)  translateY(-12px)" } },
  "@keyframes floatY4": { "0%,100%": { transform: "rotate(0deg)   translateY(0)" }, "50%": { transform: "rotate(0deg)   translateY(-12px)" } },
  "@keyframes floatY5": { "0%,100%": { transform: "rotate(5deg)   translateY(0)" }, "50%": { transform: "rotate(5deg)   translateY(-12px)" } },
  "@keyframes floatY6": { "0%,100%": { transform: "rotate(13deg)  translateY(0)" }, "50%": { transform: "rotate(13deg)  translateY(-12px)" } },
  "@keyframes floatY7": { "0%,100%": { transform: "rotate(24deg)  translateY(0)" }, "50%": { transform: "rotate(24deg)  translateY(-12px)" } },
  "@keyframes floatY8": { "0%,100%": { transform: "rotate(36deg)  translateY(0)" }, "50%": { transform: "rotate(36deg)  translateY(-12px)" } },
});

/* =========================================================
   PAGE WRAPPER
========================================================= */
export const PageWrapper = styled.div({
  fontFamily: FONT.poppins,
  background: "#0e1020",
  minHeight:  "100svh",
  position:   "relative",
  overflow:   "hidden",
});

/* =========================================================
   BACKGROUND LAYERS
========================================================= */
export const BgBase = styled.div({
  position:   "absolute",
  inset:      0,
  background: "radial-gradient(ellipse 100% 70% at 50% 0%, #1a1640 0%, #0e1020 55%, #0a0c18 100%)",
  zIndex:     0,
});

export const GlowCenter = styled.div({
  position:      "absolute",
  top:           "-5%",
  left:          "50%",
  transform:     "translateX(-50%)",
  width:         "900px",
  height:        "600px",
  background:    "radial-gradient(ellipse 70% 65% at 50% 30%, rgba(90,60,200,0.32) 0%, transparent 70%)",
  pointerEvents: "none",
  zIndex:        0,
});

export const GlowLeft = styled.div({
  position:                "absolute",
  top:                     "20%",
  left:                    "-5%",
  width:                   "460px",
  height:                  "460px",
  background:              "radial-gradient(ellipse at center, rgba(255,140,30,0.22) 0%, transparent 65%)",
  pointerEvents:           "none",
  zIndex:                  0,
  animationName:           "pulse",
  animationDuration:       "5s",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
});

export const GlowRight = styled.div({
  position:                "absolute",
  top:                     "20%",
  right:                   "-5%",
  width:                   "460px",
  height:                  "460px",
  background:              "radial-gradient(ellipse at center, rgba(255,120,20,0.18) 0%, transparent 65%)",
  pointerEvents:           "none",
  zIndex:                  0,
  animationName:           "pulse",
  animationDuration:       "5s",
  animationTimingFunction: "ease-in-out",
  animationDelay:          "1.8s",
  animationIterationCount: "infinite",
});

export const Grain = styled.div({
  position:        "absolute",
  inset:           0,
  backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.038'/%3E%3C/svg%3E\")",
  backgroundSize:  "180px",
  pointerEvents:   "none",
  opacity:         0.5,
  zIndex:          0,
});

/* =========================================================
   BOKEH PARTICLE
========================================================= */
export type BokehDotProps = {
  $x: string;
  $y: string;
  $r: number;
  $op: number;
  $anim: "bokeh1" | "bokeh2";
  $dur: number;
  $delay: number;
};

export const BokehDot = styled.div<BokehDotProps>(({ $x, $y, $r, $op, $anim, $dur, $delay }) => ({
  position:                "absolute",
  left:                    $x,
  top:                     $y,
  width:                   $r * 2,
  height:                  $r * 2,
  borderRadius:            "50%",
  background:              `radial-gradient(circle, rgba(255,160,40,${$op}) 0%, transparent 70%)`,
  pointerEvents:           "none",
  zIndex:                  1,
  animationName:           $anim,
  animationDuration:       `${$dur}s`,
  animationTimingFunction: "ease-in-out",
  animationDelay:          `${$delay}s`,
  animationIterationCount: "infinite",
}));

/* =========================================================
   NAVIGATION
========================================================= */
export const Nav = styled.header({
  position:                "absolute",
  top:                     0,
  left:                    0,
  right:                   0,
  zIndex:                  200,
  display:                 "flex",
  alignItems:              "center",
  justifyContent:          "space-between",
  height:                  "64px",
  padding:                 "0 clamp(20px, 4vw, 52px)",
  background:              "rgba(14,16,32,0.88)",
  backdropFilter:          "blur(20px) saturate(160%)",
  borderBottom:            "1px solid rgba(255,255,255,0.07)",
  animationName:           "fadeIn",
  animationDuration:       "0.5s",
  animationTimingFunction: "ease",
  animationFillMode:       "both",
});

export const Logo = styled.a({
  display:        "flex",
  alignItems:     "center",
  gap:            "9px",
  textDecoration: "none",
});

export const LogoIcon = styled.img({
  width:        "28px",
  height:       "28px",
  objectFit:    "contain",
  borderRadius: "7px",
  display:      "block",
});

export const LogoWordmark = styled.span({
  fontWeight:    700,
  fontSize:      "clamp(14px, 1.6vw, 18px)",
  color:         "#fafafa",
  letterSpacing: "-0.3px",
  "& span":      { color: "#ff6e6e" },
});

export const NavLinks = styled.nav({
  display:    "flex",
  alignItems: "center",
  gap:        "clamp(18px, 2.5vw, 36px)",
  "@media (max-width: 640px)": { display: "none" },
});

export type NavLinkProps = {
  $active?: boolean;
};

export const NavLink = styled.a<NavLinkProps>(({ $active }) => ({
  fontSize:       "clamp(12px, 1.2vw, 14px)",
  color:          $active ? "#ff6e6e" : "rgba(255,255,255,0.75)",
  fontWeight:     $active ? 600 : 400,
  textDecoration: "none",
  transition:     "color 0.15s",
  "&:hover":      { color: "#fff" },
}));

export const NavCTA = styled.button({
  display:      "flex",
  alignItems:   "center",
  gap:          "7px",
  padding:      "7px 14px",
  borderRadius: "999px",
  background:   "rgba(255,255,255,0.07)",
  border:       "1px solid rgba(255,255,255,0.12)",
  cursor:       "pointer",
  color:        "rgba(255,255,255,0.75)",
  fontSize:     "13px",
  fontFamily:   FONT.poppins,
  transition:   "background 0.15s",
  "&:hover":    { background: "rgba(255,255,255,0.12)" },
});

export const NavFlag = styled.img({
  width:        "22px",
  height:       "16px",
  objectFit:    "cover",
  borderRadius: "3px",
  display:      "block",
});

export const NavChevron = styled.img({
  width:        "12px",
  height:       "12px",
  objectFit:    "contain",
  opacity:      0.65,
  display:      "block",
});

export const CTAIcon = styled.img({
  width:     "22px",
  height:    "22px",
  objectFit: "contain",
  display:   "block",
});

/* =========================================================
   HERO SECTION
========================================================= */
export const HeroSection = styled.section({
  position:      "relative",
  zIndex:        2,
  display:       "flex",
  flexDirection: "column",
  alignItems:    "center",
  paddingTop:    "64px",
  minHeight:     "100svh",
});

/* =========================================================
   FAN GROUP
========================================================= */
export const FanGroup = styled.div({
  position:   "relative",
  width:      "clamp(340px, 88vw, 1000px)",
  height:     "clamp(220px, 42vw, 460px)",
  flexShrink: 0,
  marginTop:  "8px",
});

export const FanGroundGlow = styled.div({
  position:                "absolute",
  bottom:                  "4px",
  left:                    "50%",
  transform:               "translateX(-50%)",
  width:                   "70%",
  height:                  "60px",
  background:              "radial-gradient(ellipse 100% 100% at 50% 100%, rgba(255,120,30,0.22) 0%, transparent 70%)",
  pointerEvents:           "none",
  animationName:           "pulse",
  animationDuration:       "3.5s",
  animationTimingFunction: "ease-in-out",
  animationIterationCount: "infinite",
});

export type FanCardProps = {
  $left: string;
  $bottom: string;
  $size: string;
  $cardIndex: number;
  $zIndex: number;
  $isCenter: boolean;
  $hovered: boolean;
  $dur: number;
  $delay: number;
};

export const FanCard = styled.div<FanCardProps>(({ $left, $bottom, $size, $cardIndex, $zIndex, $isCenter, $hovered, $dur, $delay }) => ({
  position:                "absolute",
  left:                    $left,
  bottom:                  $bottom,
  width:                   $size,
  height:                  $size,
  borderRadius:            "12px",
  overflow:                "hidden",
  cursor:                  "pointer",
  zIndex:                  $hovered ? 100 : $zIndex,
  border:                  $isCenter
    ? "1.5px solid rgba(255,160,50,0.4)"
    : "1px solid rgba(255,255,255,0.1)",
  boxShadow:               $isCenter
    ? $hovered
      ? "0 20px 60px rgba(0,0,0,.85), 0 0 0 2px rgba(255,160,50,.7), 0 0 40px rgba(255,120,30,.4)"
      : "0 14px 50px rgba(0,0,0,.75), 0 0 0 1.5px rgba(255,160,50,.5), 0 0 30px rgba(255,120,30,.25)"
    : $hovered
      ? "0 14px 40px rgba(0,0,0,.8), 0 0 0 1.5px rgba(255,160,50,.5)"
      : "0 8px 28px rgba(0,0,0,.65), 0 0 0 1px rgba(255,255,255,.08)",
  transition:              "box-shadow 0.3s",
  animationName:           `floatY${$cardIndex}`,
  animationDuration:       `${$dur}s`,
  animationTimingFunction: "ease-in-out",
  animationDelay:          `${$delay}s`,
  animationIterationCount: "infinite",
}));

/* =========================================================
   HERO CONTENT
========================================================= */
export const HeroContent = styled.div({
  position:                "relative",
  zIndex:                  5,
  display:                 "flex",
  flexDirection:           "column",
  alignItems:              "center",
  textAlign:               "center",
  gap:                     "18px",
  maxWidth:                "680px",
  padding:                 "28px 24px 80px",
  animationName:           "fadeUp",
  animationDuration:       "0.7s",
  animationDelay:          "0.25s",
  animationTimingFunction: "ease",
  animationFillMode:       "both",
});

export const BadgeWrapper = styled.div({
  display:        "inline-flex",
  alignItems:     "center",
  gap:            "10px",
  padding:        "5px 16px 5px 5px",
  borderRadius:   "999px",
  background:     "rgba(20,22,40,0.9)",
  border:         "1px solid rgba(255,255,255,0.1)",
  backdropFilter: "blur(8px)",
});

export const BadgePill = styled.span({
  padding:       "3px 12px",
  borderRadius:  "999px",
  background:    "linear-gradient(100deg, #ff6e6e -5%, #252396 115%)",
  fontSize:      "11px",
  fontWeight:    700,
  color:         "#fff",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
});

export const BadgeLabel = styled.span({
  fontSize: "13px",
  color:    "rgba(255,255,255,0.75)",
});

export const HeroHeadline = styled.h1({
  margin:        0,
  fontWeight:    800,
  fontSize:      "clamp(1rem, 5.5vw, 2.4rem)",
  lineHeight:    1.12,
  letterSpacing: "-0.03em",
  color:         "#fff",
});

export const HeroSubtitle = styled.p({
  margin:     0,
  fontSize:   "clamp(14px, 1.6vw, 17px)",
  lineHeight: 1.7,
  color:      "rgba(255,255,255,0.55)",
  maxWidth:   "50ch",
});

export const CTAButton = styled.button({
  display:      "inline-flex",
  alignItems:   "center",
  gap:          "10px",
  padding:      "16px 36px",
  borderRadius: "999px",
  background:   "linear-gradient(135deg, #e63c2f, #c22216)",
  border:       "none",
  cursor:       "pointer",
  fontFamily:   FONT.poppins,
  fontWeight:   700,
  fontSize:     "clamp(14px, 1.5vw, 17px)",
  color:        "#fff",
  boxShadow:    "0 0 0 1px rgba(230,60,47,0.4), 0 10px 36px rgba(220,40,30,0.5), 0 2px 8px rgba(0,0,0,0.4)",
  transition:   "transform 0.2s, box-shadow 0.2s",
  "&:hover": {
    transform: "translateY(-3px) scale(1.02)",
    boxShadow: "0 0 0 1px rgba(230,60,47,0.6), 0 16px 48px rgba(220,40,30,0.65), 0 4px 12px rgba(0,0,0,0.4)",
  },
  "&:active": { transform: "translateY(0) scale(1)" },
});

/* =========================================================
   WIREFRAME DECORATION
========================================================= */
export const WireframeCard = styled.div({
  position:      "absolute",
  bottom:        "-30px",
  left:          "50%",
  transform:     "translateX(-50%)",
  width:         "min(900px, 88vw)",
  height:        "140px",
  background:    "linear-gradient(180deg, rgba(255,255,255,0.015) 0%, transparent 100%)",
  border:        "1px solid rgba(255,200,100,0.18)",
  borderRadius:  "20px 20px 0 0",
  pointerEvents: "none",
  zIndex:        3,
  boxShadow:     "0 -1px 0 rgba(255,200,100,0.1), inset 0 1px 0 rgba(255,200,100,0.06)",
  "&::after": {
    content: '"↓"',
    position: "absolute",
    bottom: "60px",
    left: "50%",
    transform: "translateX(-50%)",
    color: "rgba(255,200,100,0.4)",
    fontSize: "18px",
    animationName: "fadeUp",
    animationDuration: "1.5s",
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
});

export type WireframeCornerProps = {
  $pos: "tl" | "tr";
};

export const WireframeCorner = styled.div<WireframeCornerProps>(({ $pos }) => ({
  position:    "absolute",
  width:       "16px",
  height:      "16px",
  borderStyle: "solid",
  borderColor: "rgba(255,180,60,0.5)",
  ...($pos === "tl"
    ? { top: "-1px", left:  "-1px", borderWidth: "2px 0 0 2px", borderRadius: "6px 0 0 0" }
    : { top: "-1px", right: "-1px", borderWidth: "2px 2px 0 0", borderRadius: "0 6px 0 0" }
  ),
}));

export type WireframeHLineProps = {
  $y: number;
};

export const WireframeHLine = styled.div<WireframeHLineProps>(({ $y }) => ({
  position:   "absolute",
  top:        `${$y}%`,
  left:       "4%",
  right:      "4%",
  height:     "1px",
  background: "rgba(255,255,255,0.03)",
}));

export type WireframeVLineProps = {
  $x: number;
};

export const WireframeVLine = styled.div<WireframeVLineProps>(({ $x }) => ({
  position:   "absolute",
  left:       `${$x}%`,
  top:        0,
  bottom:     0,
  width:      "1px",
  background: "rgba(255,255,255,0.03)",
}));

/* =========================================================
   CARD CONTENT
========================================================= */
export const CharImgWrap = styled.div({
  width:          "100%",
  height:         "100%",
  display:        "flex",
  alignItems:     "flex-end",
  justifyContent: "center",
  overflow:       "hidden",
});

export const CharImg = styled.img({
  width:           "100%",
  height:          "115%",
  objectFit:       "cover",
  objectPosition:  "top center",
  display:         "block",
});