"use client";
import styled from "styled-components";

export const MobilePage = styled.section({
  position: "relative",
  width: "min(390px, 100%)",
  minHeight: "1814px",
  margin: "0 auto",
  background: "transparent",
  borderLeft: "1px dashed rgba(62, 62, 62, 0.95)",
  borderRight: "1px dashed rgba(62, 62, 62, 0.95)",

  "@media (max-width: 400px)": {
    width: "100%",
    borderLeft: 0,
    borderRight: 0,
  },
});

export const MobileHeader = styled.header({
  position: "relative",
  width: "100%",
  height: "70px",
  borderBottom: "1px dashed rgba(62, 62, 62, 0.95)",
});

export const Brand = styled.span({
  position: "absolute",
  left: "24px",
  top: "19px",
  fontFamily: "'Switzer', sans-serif",
  fontStyle: "normal",
  fontWeight: 700,
  fontSize: "18px",
  lineHeight: "105%",
  color: "#b2b2b2",
});

export const Chip = styled.div({
  boxSizing: "border-box",
  position: "absolute",
  left: "50%",
  top: "19px",
  transform: "translateX(-50%)",
  width: "144px",
  height: "32px",
  border: "1px dashed #5b5b5b",
  borderRadius: "50px",
  display: "flex",
  alignItems: "center",
  gap: "4px",
  padding: "6px 12px",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "12px",
  lineHeight: "165%",
  color: "#b8b8b8",
  background: "radial-gradient(50% 50% at 50% 50%, #2b2b2b 0%, #343434 100%)",
  whiteSpace: "nowrap",
});

export const ChipDot = styled.span({
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  background: "radial-gradient(50% 50% at 50% 50%, #4dcdff 0%, #0791c8 100%)",
  flexShrink: 0,
});

export const MenuButton = styled.button({
  position: "absolute",
  right: "24px",
  top: "22px",
  width: "24px",
  height: "24px",
  border: 0,
  padding: 0,
  margin: 0,
  background: "transparent",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: "4px",
  cursor: "pointer",

  "& span": {
    width: "18px",
    margin: "0 auto",
    borderTop: "2px solid #a1a1a1",
  },
});

export const TopGuideLeft = styled.div({
  position: "absolute",
  top: 0,
  left: "80px",
  width: "1px",
  height: "70px",
  borderLeft: "1px dashed rgba(62, 62, 62, 0.95)",
});

export const TopGuideRight = styled.div({
  position: "absolute",
  top: 0,
  right: "85px",
  width: "1px",
  height: "70px",
  borderLeft: "1px dashed rgba(62, 62, 62, 0.95)",
});

export const HeroSection = styled.section({
  boxSizing: "border-box",
  width: "100%",
  padding: "33px 24px 0",
  display: "flex",
  flexDirection: "column",
  gap: "26px",

  "@media (max-width: 400px)": {
    paddingLeft: "16px",
    paddingRight: "16px",
  },
});

export const Headline = styled.h1({
  width: "342px",
  margin: 0,
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "38px",
  lineHeight: "105%",
  color: "#858585",

  "@media (max-width: 400px)": {
    width: "100%",
  },
});

export const ProjectButton = styled.button<{ $active?: boolean }>(({ $active }) => ({
  boxSizing: "border-box",
  width: "342px",
  height: "44px",
  border: 0,
  borderBottom: "1px dashed #c9c9c9",
  borderRadius: "100px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "8px 12px 8px 8px",
  cursor: "pointer",
  background: $active
    ? "linear-gradient(113.77deg, rgba(117,117,117,0.2) 11.21%, rgba(255,255,255,0.2) 36.1%, rgba(117,117,117,0.2) 63.51%), url('/bg-blur.webp'), linear-gradient(0deg, rgba(0,171,238,0.9), rgba(0,171,238,0.9)), linear-gradient(90deg, rgba(240,240,240,0.2) 0%, rgba(255,255,255,0.2) 100%)"
    : "linear-gradient(113.77deg, rgba(117,117,117,0.2) 11.21%, rgba(255,255,255,0.2) 36.1%, rgba(117,117,117,0.2) 63.51%), url('/bg-blur.webp'), linear-gradient(0deg, rgba(255,255,255,0.9), rgba(255,255,255,0.9)), linear-gradient(90deg, rgba(240,240,240,0.2) 0%, rgba(255,255,255,0.2) 100%)",
  boxShadow: "0 7px 14px rgba(0,0,0,0.55)",

  "@media (max-width: 400px)": {
    width: "100%",
  },
}));

export const ProjectAvatar = styled.span({
  width: "22px",
  height: "22px",
  borderRadius: "50%",
  background: "url('/IMG_6721.png') center/cover no-repeat",
  flexShrink: 0,
});

export const ProjectText = styled.span<{ $active?: boolean }>(({ $active }) => ({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "14px",
  lineHeight: "170%",
  color: $active ? "#ffffff" : "#222",
}));

export const ProjectIcon = styled.span<{ $active?: boolean }>(({ $active }) => ({
  width: "18px",
  height: "18px",
  background: $active
    ? "url('/mailbox-white.png') center/contain no-repeat"
    : "url('/mailbox-black.png') center/contain no-repeat",
}));

export const TagsBlock = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "342px",

  "@media (max-width: 400px)": {
    width: "100%",
  },
});

export const TagRow = styled.div({
  display: "flex",
  gap: "10px",

  "@media (max-width: 400px)": {
    flexWrap: "wrap",
  },
});

export const Tag = styled.span({
  boxSizing: "border-box",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: "25px",
  padding: "4px 12px",
  border: "1px dashed #5b5b5b",
  borderRadius: "100px",
  background: "radial-gradient(50% 50% at 50% 50%, #2b2b2b 0%, #343434 100%)",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "10px",
  lineHeight: "170%",
  color: "#b8b8b8",
  whiteSpace: "nowrap",
});

export const LogosBlock = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "342px",

  "@media (max-width: 400px)": {
    width: "100%",
  },
});

export const LogoRow = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  minHeight: "26px",
});

export const Logo = styled.span<{ $src: string }>(({ $src }) => ({
  width: "48px",
  height: "20px",
  backgroundImage: `url('${$src}')`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "contain",
  filter: "grayscale(1) brightness(0.9)",
  opacity: 0.95,
}));

export const MorePill = styled.span({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  height: "17px",
  padding: "0 9px",
  border: "1px dashed #5b5b5b",
  borderRadius: "1000px",
  background: "radial-gradient(50% 50% at 50% 50%, #2b2b2b 0%, #343434 100%)",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "10px",
  lineHeight: "170%",
  color: "#b8b8b8",
});

export const SectionDivider = styled.div({
  width: "100%",
  borderTop: "1px dashed rgba(62, 62, 62, 0.95)",
  marginTop: "20px",
});

export const WallSection = styled.section({
  width: "100%",
  padding: "16px 0 0",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "18px",
});

export const WallTitle = styled.p({
  width: "100%",
  margin: 0,
  textAlign: "center",
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 400,
  fontSize: "10px",
  lineHeight: "170%",
  color: "#b8b8b8",
});

export const TestimonialCard = styled.article({
  boxSizing: "border-box",
  width: "340px",
  minHeight: "179px",
  border: "1px dashed #474747",
  borderRadius: "2px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: "22px",
  background: "radial-gradient(50% 50% at 50% 50%, #333 0%, #303030 40.87%, #272727 100%)",

  "@media (max-width: 400px)": {
    width: "100%",
  },
});

export const Quote = styled.p({
  margin: 0,
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "18px",
  lineHeight: "125%",
  color: "#c3c3c3",
});

export const Author = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "8px",
});

export const AuthorAvatar = styled.span<{ $src: string }>(({ $src }) => ({
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: `url('${$src}') center/cover no-repeat`,
  flexShrink: 0,
}));

export const AuthorMeta = styled.span({
  display: "flex",
  flexDirection: "column",
});

export const AuthorName = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "16px",
  lineHeight: "145%",
  color: "#fff",
});

export const AuthorRole = styled.span({
  fontFamily: "'Switzer', sans-serif",
  fontWeight: 300,
  fontSize: "12px",
  lineHeight: "145%",
  color: "#8e8e8e",
});

export const Dots = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "8px",

  "& span": {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#414141",
  },
});

export const DotActive = styled.span({
  background: "#adadad !important",
});

export const PreviewStack = styled.section({
  width: "100%",
  padding: "12px 20px 32px",
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
});

export const PreviewCard = styled.article({
  width: "350px",
  height: "234px",
  background: "#161616",
  border: "1px solid #282828",
  overflow: "hidden",

  "@media (max-width: 400px)": {
    width: "100%",
  },
});

export const PreviewImageDark = styled.span({
  display: "block",
  width: "100%",
  height: "100%",
  backgroundImage: "url('/images/dark mode.png')",
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
});

export const PreviewImageWireframe = styled.span({
  display: "block",
  width: "100%",
  height: "100%",
  backgroundImage: "url('/images/Wireframe - 6.png')",
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
});