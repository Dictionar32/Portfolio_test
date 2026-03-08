"use client";
import styled, { keyframes } from "styled-components";

const fadeSlideLeft = keyframes`
  from { opacity: 0; transform: translateX(-18px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const fadeSlideRight = keyframes`
  from { opacity: 0; transform: translateX(18px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const fadeSlideDown = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
`;

export const NavbarPage = styled.main({
  minHeight: "100vh",
  height: "100vh",
  background: "transparent",
  padding: 0,
  boxSizing: "border-box",
  overflow: "visible",
  animation: `${fadeIn.getName()} 0.4s ease both`,
  "@media (max-width: 1200px)": {
    height: "auto",
    overflow: "visible",
  },
});

export const NavbarShell = styled.div({
  width: "min(1440px, 100%)",
  height: "100vh",
  margin: "0 auto",
  display: "flex",
  alignItems: "stretch",
  gap: 0,
  position: "relative",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "70px",
    left: 0,
    right: 0,
    borderTop: "1px dashed rgba(255,255,255,0.08)",
    pointerEvents: "none",
    zIndex: 6,
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "398px",
    borderLeft: "1px dashed rgba(255,255,255,0.08)",
    pointerEvents: "none",
    zIndex: 6,
  },
  "@media (max-width: 1200px)": { display: "none" },
});

export const HeroCol = styled.div({
  width: "398px",
  flex: "0 0 398px",
  display: "flex",
  position: "relative",
  overflowX: "hidden",
  overflowY: "visible",
  background: "transparent",
  animation: `${fadeSlideLeft.getName()} 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both`,
  "@media (max-width: 1450px)": { width: "398px", flex: "0 0 398px" },
});

export const MainCol = styled.div({
  minWidth: 0,
  width: "1042px",
  flex: "0 0 1042px",
  height: "100vh",
  overflowY: "auto",
  overflowX: "hidden",
  background: "transparent",
  animation: `${fadeSlideRight.getName()} 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both`,
  "@media (max-width: 1450px)": { width: "auto", flex: "1 1 auto" },
});

export const MainContent = styled.div({ paddingTop: 0 });

export const MobileShell = styled.div({
  display: "none",
  "@media (max-width: 1200px)": { display: "block", width: "100%" },
});

export const NavbarBackground = styled.div({
  width: "100%",
  minHeight: "70px",
  background:
    "linear-gradient(180deg, rgba(10, 12, 18, 0.84) 0%, rgba(10, 12, 18, 0.5) 100%)",
  display: "flex",
  alignItems: "center",
  padding: "0 clamp(20px, 3vw, 44px)",
  boxSizing: "border-box",
  overflow: "visible",
  animation: `${fadeSlideDown.getName()} 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both`,
  "@media (max-width: 640px)": { minHeight: "60px" },
});

export const Navbar = styled.nav({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  minHeight: "22px",
  gap: "18px",
});

export const MenuItems = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "clamp(20px, 3vw, 36px)",
  minWidth: 0,
  flex: "1 1 auto",
  order: 0,
  overflowX: "auto",
  overflowY: "visible",
  whiteSpace: "nowrap",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
});

export const MenuItem = styled.button<{ $active?: boolean }>(({ $active }) => ({
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontWeight: $active ? 560 : 380,
  fontVariationSettings: $active ? '"wght" 560' : '"wght" 380',
  fontSize: "13.5px",
  letterSpacing: $active ? "0.01em" : "0.02em",
  lineHeight: "1",
  color: $active ? "#F2F2F2" : "#666666",
  background: "none",
  border: "none",
  padding: "5px 0",
  flex: "0 0 auto",
  whiteSpace: "nowrap",
  cursor: "pointer",
  position: "relative",
  transition: "color 0.25s ease, font-variation-settings 0.25s ease",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "-1px",
    left: 0,
    right: 0,
    height: "1px",
    background: $active
      ? "linear-gradient(90deg, transparent, #ffffff88, transparent)"
      : "transparent",
    backgroundSize: "200% auto",
    animation: $active ? `${shimmer.getName()} 2.5s linear infinite` : "none",
    transition: "background 0.3s ease",
  },
  "&:hover": { color: "#D4D4D4" },
}));

export const MenuItemWrap = styled.div({
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  flex: "0 0 auto",
});

export const MenuItemHint = styled.div<{ $visible?: boolean }>(({ $visible }) => ({
  position: "absolute",
  left: "50%",
  bottom: "calc(100% + 10px)",
  transform: $visible ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(4px)",
  padding: "5px 9px",
  borderRadius: "6px",
  border: "1px dashed rgba(255,255,255,0.12)",
  background: "rgba(14, 18, 28, 0.92)",
  backdropFilter: "blur(8px)",
  color: "#aaaaaa",
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 380',
  fontSize: "10.5px",
  letterSpacing: "0.025em",
  lineHeight: "1.4",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  opacity: $visible ? 1 : 0,
  visibility: $visible ? "visible" : "hidden",
  transition: "opacity 0.2s ease, visibility 0.2s ease, transform 0.2s ease",
  zIndex: 30,
}));

export const SocialIcons = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "clamp(9px, 1vw, 13px)",
  flexShrink: 0,
  flex: "none",
  order: 1,
  "@media (max-width: 680px)": { display: "none" },
});

export const IconButtonSocial = styled.a<{ $src: string }>(({ $src }) => ({
  display: "block",
  background: `url('${$src}') center/contain no-repeat`,
  flexShrink: 0,
  opacity: 0.5,
  transition: "opacity 0.2s ease, transform 0.2s ease",
  cursor: "pointer",
  "&:hover": { opacity: 1, transform: "translateY(-1px)" },
}));

export const IconLinkedin = styled(IconButtonSocial)({ width: "22px", height: "22px", order: 0 });
export const IconTwitter  = styled(IconButtonSocial)({ width: "22px", height: "22px", order: 1 });
export const IconInstagram= styled(IconButtonSocial)({ width: "20px", height: "20px", order: 2 });
export const IconDribbble = styled(IconButtonSocial)({ width: "17.88px", height: "17.88px", order: 3 });
export const IconBehance  = styled(IconButtonSocial)({ width: "24.75px", height: "15.58px", order: 4 });
