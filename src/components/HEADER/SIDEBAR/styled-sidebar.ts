import styled, { keyframes } from "styled-components"

const poppins = "'Poppins', sans-serif"
const manrope = "'Manrope', sans-serif"

const fadeSlideIn = keyframes`
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
`

export const Sidebar = styled.aside({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "column",
  padding: "18px 10px",
  position: "relative",
  top: "auto",
  alignSelf: "stretch",
  width: "180px",
  height: "680px",
  flexShrink: 0,
  background: "#0d0d0d",
  borderRight: "1px solid rgba(255,255,255,0.05)",
  animation: `${fadeSlideIn.getName()} 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both`,
  "@media (max-width: 1024px)": {
    position: "relative", top: "auto", width: "100%", height: "auto",
    maxHeight: "none", padding: "12px 10px", borderRight: "none",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
})

export const SidebarTop = styled.div({ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "8px" })
export const SidebarMiddle = styled.div({
  display: "flex", flexDirection: "column", gap: "2px", flex: 1, overflowY: "auto", scrollbarWidth: "thin",
  "&::-webkit-scrollbar": { width: "3px" },
  "&::-webkit-scrollbar-thumb": { background: "#1e1e1e", borderRadius: "4px" },
  "@media (max-width: 1024px)": { flex: "none", maxHeight: "280px" },
})
export const SidebarBottom = styled.div({
  display: "flex", flexDirection: "column", gap: "2px", paddingTop: "10px", borderTop: "1px solid rgba(255,255,255,0.05)",
})
export const SidebarLogo = styled.div({ display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: "4px" })
export const SidebarLogoText = styled.span({ fontFamily: poppins, fontWeight: 700, fontSize: "13px", letterSpacing: "0.01em", color: "#F0F0F0" })
export const SectionGroup = styled.div({ display: "flex", flexDirection: "column", gap: "4px", width: "100%" })

interface MenuItemProps { $active?: boolean; $height?: string; $justify?: "center" | "flex-start" }

export const MenuItem = styled.button<MenuItemProps>(({ $active, $height = "30px", $justify = "center" }) => ({
  display: "flex", alignItems: "center", justifyContent: $justify, gap: "8px",
  width: "100%", height: $height, padding: "6px 10px", borderRadius: "5px", border: "none", cursor: "pointer",
  background: $active ? "#1c1c1c" : "transparent",
  boxShadow: $active ? "inset 0 0 0 1px rgba(255,255,255,0.06)" : "none",
  transition: "background 0.15s ease, box-shadow 0.15s ease",
  "&:hover": { background: "#181818" },
}))

export const CreditsMenuItem = styled(MenuItem)({ position: "relative", isolation: "isolate" })
export const WalletDecor = styled.div({
  position: "absolute", width: "44px", height: "44px", right: "-10px", top: "-10px",
  opacity: 0.3, transform: "rotate(-13deg)", pointerEvents: "none",
  background: "url('/icons/wallet.png') center/contain no-repeat",
})
export const CreditsPillRow = styled.div({ display: "flex", alignItems: "center", gap: "4px", width: "100%" })
export const TopUpButton = styled.button({
  display: "flex", justifyContent: "center", alignItems: "center", padding: "5px 9px",
  background: "linear-gradient(180deg, #AE86F7 0%, #573C8A 100%)", borderRadius: "40px", border: "none", cursor: "pointer",
  fontFamily: manrope, fontWeight: 700, fontSize: "7px", letterSpacing: "0.03em", color: "#EFEFEF",
  transition: "opacity 0.15s ease", "&:hover": { opacity: 0.85 },
})
export const RenewPill = styled.div({
  display: "flex", justifyContent: "center", alignItems: "center", padding: "5px 8px",
  background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "40px",
  fontFamily: manrope, fontSize: "7px", color: "#888888",
})
export const SectionLabel = styled.span({
  fontFamily: poppins, fontWeight: 500, fontSize: "9.5px", letterSpacing: "0.06em",
  textTransform: "uppercase", color: "#484848", paddingLeft: "10px",
})
export const MenuIcon = styled.img<{ $size?: string }>(({ $size = "14px" }) => ({ width: $size, height: $size, opacity: 0.7, flexShrink: 0 }))
export const ChevronIcon = styled.img<{ $rotate?: boolean }>(({ $rotate }) => ({
  width: "9px", height: "9px", opacity: 0.4, transition: "transform 0.2s ease, opacity 0.2s ease",
  transform: $rotate ? "rotate(0deg)" : "rotate(180deg)",
}))
export const MenuLabel = styled.span<{ $large?: boolean }>(({ $large }) => ({
  fontFamily: poppins, fontSize: $large ? "10px" : "9.5px", fontWeight: 400, letterSpacing: "0.01em", color: "#C8C8C8", flex: 1, textAlign: "left",
}))
export const SubMenuGroup = styled.div({ display: "flex", flexDirection: "column", gap: "1px", width: "100%", position: "relative" })
export const ConnectorLine = styled.div({
  position: "absolute", left: "16px", top: "34px", bottom: 0, borderLeft: "1px solid rgba(255,255,255,0.05)", pointerEvents: "none",
})
