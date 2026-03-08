"use client";
import { FONT } from '@/fonts';
import styled, { keyframes } from "styled-components";

const fadeUp = keyframes` from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } `

export const YuroAIToolsWrapper = styled.div({
  position: "relative", zIndex: 1, width: "100%", margin: "0 auto",
  background: "#111111", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "6px",
  padding: "clamp(12px, 2vw, 20px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px",
  animation: `${fadeUp.getName()} 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both`,
})
export const WireframeContainer = styled.div({
  position: "relative", width: "100%", minHeight: "64px", background: "#0c0c0c",
  border: "1px solid rgba(255,255,255,0.06)", borderRadius: "6px",
  padding: "clamp(10px, 2vw, 20px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px", overflow: "hidden",
})
export const DashboardShell = styled.div({
  display: "flex", alignItems: "stretch", gap: "0px", width: "100%", minWidth: 0,
  "@media (max-width: 1024px)": { flexDirection: "column", gap: "12px" },
})
export const DashboardMain = styled.div({ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "20px" })
export const BottomFrame = styled.div({
  width: "100%", minHeight: "auto", background: "#111111", borderRadius: "6px",
  padding: "clamp(12px, 2vw, 20px)", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px",
})
export const ShowcasePanel = styled.div<{ $height?: string; $position?: string; $src?: string }>(
  ({ $height = "320px", $position = "center top", $src = "/images/split_right.jpg" }) => ({
    width: "100%", height: $height, borderRadius: "5px", border: "1px solid rgba(255,255,255,0.06)",
    background: `url('${$src}') ${$position}/cover no-repeat, #0a0d12`, overflow: "hidden",
  })
)
export const ShowcaseScroller = styled.div({
  width: "100%", display: "flex", gap: "12px", overflowX: "auto", overflowY: "hidden",
  paddingBottom: "6px", scrollSnapType: "x mandatory", scrollbarWidth: "thin",
  "&::-webkit-scrollbar": { height: "4px" },
  "&::-webkit-scrollbar-thumb": { background: "#222222", borderRadius: "999px" },
})
export const ShowcaseCard = styled.div<{ $src: string }>(({ $src }) => ({
  flex: "0 0 auto", width: "min(320px, 85%)", minWidth: "260px", height: "188px",
  borderRadius: "5px", border: "1px solid rgba(255,255,255,0.06)",
  background: `url('${$src}') center/cover no-repeat, #0a0d12`, scrollSnapAlign: "start", overflow: "hidden",
  transition: "border-color 0.2s ease", "&:hover": { borderColor: "rgba(255,255,255,0.12)" },
}))
export const WireframeVerticalScroller = styled.div({
  width: "min(1040px, 100%)", marginTop: "20px", marginInline: "auto",
  display: "flex", flexDirection: "column", alignItems: "flex-start", padding: 0, gap: "16px",
})
export const WireframeVerticalCard = styled.div<{ $height?: string }>(({ $height }) => ({
  width: "100%", height: $height || "auto", borderRadius: "5px",
  border: "1px solid rgba(255,255,255,0.06)", background: "#141414", overflow: "hidden",
}))
export const WireframeVerticalImage = styled.img<{ $fit?: "cover" | "contain" }>(({ $fit = "cover" }) => ({
  width: "100%", height: "auto", display: "block", objectFit: $fit, background: "#0a0d12",
}))

const CardBase = styled.div<{ $width?: string; $height?: string; $padding?: string }>(
  ({ $padding }) => ({
    display: "flex", flexDirection: "column", alignItems: "flex-start",
    padding: $padding || "15px", gap: "6.45px", position: "relative",
    width: "100%", height: "121.34px",
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "7.75px", overflow: "hidden", cursor: "pointer",
    transition: "border-color 0.2s ease, transform 0.2s ease",
    "&:hover": { borderColor: "rgba(255,255,255,0.1)", transform: "translateY(-1px)" },
  })
)
export const ToolCardLarge = styled(CardBase)({ width: "100%", height: "121.34px", padding: "15.49px 12.91px" })
export const ToolCardSmall = styled(CardBase)({ width: "100%", height: "121.34px", padding: "15.49px 14.2px" })

export const CardContent = styled.div<{ width?: string; height?: string }>(({ width, height }) => ({
  display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px",
  width: width || "133px", height: height || "77px", zIndex: 0,
}))
export const CardTitle = styled.h3<{ width?: string }>(({ width }) => ({
  width: width || "133px", fontFamily: FONT.poppins, fontWeight: 600,
  fontSize: "11px", letterSpacing: "-0.005em", lineHeight: "15px", color: "#F0F0F0", margin: 0,
}))
export const CardDescription = styled.p<{ width?: string; height?: string }>(({ width, height }) => ({
  width: width || "133px", height: height || "53px",
  fontFamily: FONT.poppins, fontWeight: 400, fontSize: "8.5px", lineHeight: "150%", color: "#888888", margin: 0, flexGrow: 1,
}))
export const CardImage = styled.div<{ $src?: string; width: string; height: string; left?: string; top?: string }>(
  ({ $src, width, height, left = "0px", top = "0px" }) => ({
    position: "absolute", width, height, left, top,
    background: `url(${$src || ""}) center/cover no-repeat`, borderRadius: "7.75px", zIndex: 1,
  })
)
export const CardImageBg = styled.div<{ width?: string; height?: string; left?: string; top?: string }>(
  ({ width = "100%", height = "100%", left = "0px", top = "0px" }) => ({
    position: "absolute", width, height, left, top, background: "#1e1e1e", borderRadius: "7.75px",
  })
)
export const ToolsSection = styled.section({
  display: "flex", flexDirection: "column", gap: "15.49px", position: "relative", width: "100%", left: 0, minWidth: 0,
  animation: `${fadeUp.getName()} 0.5s ease 0.25s both`,
})
export const ToolsHeader = styled.div({ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", height: "21.3px" })
export const SectionTitle = styled.h2({ fontFamily: FONT.poppins, fontWeight: 700, fontSize: "15px", letterSpacing: "-0.01em", lineHeight: "15px", color: "#F0F0F0", margin: 0 })
export const ToolsGrid = styled.div({ display: "flex", flexDirection: "column", gap: "12.91px" })
export const ToolsRow = styled.div({
  display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: "12.91px", overflow: "visible",
  "@media (max-width: 1200px)": { gridTemplateColumns: "1fr" },
})
