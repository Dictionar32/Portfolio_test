import styled from "styled-components"

/* =========================================================
   CONSTANTS
========================================================= */

const SIZE = {
  cardH: "231.07px",
  innerH: "211.71px",
  thumbH: "157.49px",
  radius: "7.74541px",
}

const FONT = {
  poppins: "'Poppins', sans-serif",
  manrope: "'Manrope', sans-serif",
}

const COLOR = {
  white: "#FFFFFF",
  grayText: "#AAAAAA",
  grayMuted: "#686868",
  border: "#313131",
}

/* =========================================================
   LAYOUT
========================================================= */

export const Wrapper = styled.div({
  position: "relative",
  width: "min(717.74px, 100%)",
  minHeight: "527.71px",
  marginRight: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "15.49px",

  "@media (max-width: 1024px)": {
    minHeight: "auto",
  },
})

export const Content = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "12.91px",
  width: "100%",
})

export const CardRow = styled.div<{ $columns?: number }>(({ $columns = 3 }) => ({
  display: "grid",
  gap: "12.91px",
  gridTemplateColumns: `repeat(${$columns}, minmax(0, 1fr))`,
  alignItems: "stretch",
  overflow: "visible",

  "@media (max-width: 1024px)": {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },
  "@media (max-width: 640px)": {
    gridTemplateColumns: "1fr",
  },
}))

/* =========================================================
   HEADER
========================================================= */

export const Header = styled.div({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  flexWrap: "wrap",
  height: "37.16px",

  "@media (max-width: 640px)": {
    height: "auto",
  },
})

export const PageTitle = styled.span({
  fontFamily: FONT.poppins,
  fontWeight: 700,
  fontSize: "16.1363px",
  color: COLOR.white,
})

export const HeaderActions = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "9.04px",
  flexWrap: "wrap",

  "@media (max-width: 640px)": {
    width: "100%",
    justifyContent: "flex-start",
  },
})

export const UpgradeButton = styled.button({
  padding: "5.16px 15.49px",
  borderRadius: "40px",
  border: "none",
  cursor: "pointer",
  fontFamily: FONT.manrope,
  fontWeight: 600,
  fontSize: "10.32px",
  color: COLOR.white,
  background:
    "linear-gradient(180deg, #AE86F7 0%, #573C8A 100%), linear-gradient(93.32deg, #AE86F7 0.23%, #8F56F9 53.14%, #AE86F7 99.12%)",
})

export const UserPill = styled.div({
  display: "flex",
  alignItems: "center",
  gap: "10.33px",
  padding: "3.87px 15.49px",
  border: `0.6px solid ${COLOR.border}`,
  borderRadius: SIZE.radius,

  "@media (max-width: 640px)": {
    width: "100%",
    justifyContent: "space-between",
    padding: "3.87px 10px",
  },
})

export const UserAvatar = styled.div<{ $src?: string }>(({ $src }) => ({
  width: "21.95px",
  height: "21.95px",
  borderRadius: "50%",
  background: `url(${$src ?? ""}) center/cover`,
}))

export const UserInfo = styled.div({
  display: "flex",
  flexDirection: "column",
})

export const UserName = styled.span({
  fontFamily: FONT.poppins,
  fontSize: "9px",
  color: COLOR.white,
})

export const UserEmail = styled.span({
  fontFamily: FONT.poppins,
  fontSize: "7.7px",
  color: COLOR.grayMuted,
})

/* =========================================================
   CARD
========================================================= */

export const Card = styled.div<{
  $border?: string
}>(({ $border }) => ({
  width: "100%",
  maxWidth: "100%",
  height: SIZE.cardH,
  display: "flex",
  flexDirection: "column",
  gap: "6.45px",
  position: "relative",
  overflow: "hidden",
  background: "rgba(217,217,217,0.2)",
  borderRadius: SIZE.radius,
  border: $border ?? "none",
  cursor: "pointer",
  transition: "0.2s ease",

  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 8px 28px rgba(0,0,0,0.5)",
  },
}))

export const Glow = styled.div<{
  $size: string
  $left: string
  $top: string
}>(({ $size, $left, $top }) => ({
  position: "absolute",
  width: $size,
  height: $size,
  left: $left,
  top: $top,
  borderRadius: "50%",
  pointerEvents: "none",
  background:
    "linear-gradient(93.32deg, rgba(174,134,247,0.3) 0.23%, rgba(143,86,249,0.3) 53.14%, rgba(174,134,247,0.3) 99.12%)",
  filter: "blur(36.7907px)",
}))

export const CardInner = styled.div<{ $w: string }>(({ $w }) => ({
  width: $w,
  height: SIZE.innerH,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "12.91px",
  zIndex: 1,
}))

/* =========================================================
   THUMBNAIL
========================================================= */

export const MaskGroup = styled.div<{ $w: string }>(({ $w }) => ({
  width: $w,
  height: SIZE.thumbH,
  position: "relative",
  overflow: "hidden",
  borderRadius: SIZE.radius,
}))


export const ThumbBase = styled.div<{
  $w?: string;
  $h?: string;
  $src?: string;
  $absolute?: boolean;
  $left?: string;
  $top?: string;
}>(({ $w, $h, $src, $absolute, $left, $top }) => ({
  width: $w ?? "100%",
  height: $h ?? SIZE.thumbH,
  position: $absolute ? "absolute" : "relative",
  left: $left ?? 0,
  top: $top ?? 0,
  borderRadius: SIZE.radius,
  background: $src ? `url(${$src}) center/cover no-repeat` : "linear-gradient(0deg, #000000, #000000), #D9D9D9",
}));

export const ThumbImage = styled.div<{ $w?: string; $src?: string }>(({ $w, $src }) => ({
  width: $w ?? "100%",
  height: "100%",
  position: "absolute",
  inset: 0,
  background: $src ? `url(${$src}) center/cover no-repeat` : "transparent",
  borderRadius: SIZE.radius,
}));

/* =========================================================
   TEXT
========================================================= */

export const CardText = styled.div<{ $w: string }>(({ $w }) => ({
  width: $w,
  padding: "0 10.32px",
  display: "flex",
  flexDirection: "column",
  gap: "3.23px",
}))

export const CardTitle = styled.h3({
  margin: 0,
  fontFamily: FONT.poppins,
  fontWeight: 700,
  fontSize: "11.6px",
  color: COLOR.white,
})

export const CardDesc = styled.p({
  margin: 0,
  fontFamily: FONT.poppins,
  fontSize: "9px",
  color: COLOR.grayText,
})

