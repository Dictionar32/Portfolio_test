"use client";
import { FONT } from '@/fonts';
import styled from 'styled-components';

export const CardWrapper = styled.div({
  boxSizing: "border-box",
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  padding: "18px",
  gap: "10px",
  width: "100%",
  maxWidth: "340px",
  height: "200px",
  background: "radial-gradient(60% 60% at 50% 40%, #2a2a2a 0%, #1e1e1e 100%)",
  border: "1px dashed rgba(255,255,255,0.08)",
  borderRadius: "4px",
  transition: "border-color 0.25s ease",

  "&:hover": {
    borderColor: "rgba(255,255,255,0.16)",
  },
});

export const CardInner = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  gap: "18px",
  width: "100%",
  maxWidth: "308px",
  height: "168px",
  flex: "1 1 auto",
  order: 0,
  alignSelf: "stretch",
  minWidth: 0,
});

export const CardContent = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  gap: "14px",
  width: "100%",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 1,
  minWidth: 0,
});

export const CardQuote = styled.p<{ $size?: number }>(({ $size }) => ({
  width: "100%",
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 300',
  fontStyle: "normal",
  fontWeight: 300,
  fontSize: `${$size ?? 15}px`,
  lineHeight: "130%",
  letterSpacing: "-0.01em",
  color: "#d8d8d8",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 0,
  margin: 0,
}));

export const CardAuthor = styled.div({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: "0px",
  gap: "10px",
  width: "100%",
  height: "46px",
  minWidth: 0,
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const AuthorAvatar = styled.div<{ $src?: string }>(({ $src }) => ({
  width: "34px",
  height: "34px",
  borderRadius: "50%",
  background: $src
    ? `url('${$src}') center/cover no-repeat`
    : "rgba(248, 217, 217, 0.2)",
  flex: "none",
  order: 0,
  flexGrow: 0,
  border: "1px solid rgba(255,255,255,0.08)",
}));

export const AuthorInfo = styled.div({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "0px",
  width: "100%",
  maxWidth: "260px",
  height: "46px",
  order: 1,
  flex: "1 1 auto",
  minWidth: 0,
});

export const AuthorName = styled.span({
  width: "100%",
  height: "26px",
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 440',
  fontStyle: "normal",
  fontWeight: 440,
  fontSize: "14px",
  lineHeight: "145%",
  letterSpacing: "0.005em",
  color: "#eeeeee",
  flex: "none",
  order: 0,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const AuthorRole = styled.span({
  width: "100%",
  height: "20px",
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 360',
  fontStyle: "normal",
  fontWeight: 360,
  fontSize: "12px",
  lineHeight: "145%",
  letterSpacing: "0.01em",
  color: "#666666",
  flex: "none",
  order: 1,
  alignSelf: "stretch",
  flexGrow: 0,
});

export const ScrollContainer = styled.div({
  display: "flex",
  flexDirection: "row",
  gap: "16px",
  width: "100%",
  overflowX: "auto",
  padding: "0",
  scrollSnapType: "x mandatory",
  WebkitOverflowScrolling: "touch",
  "&::-webkit-scrollbar": {
    display: "none",
  },
  scrollbarWidth: "none",
});

export const CardSnap = styled.div({
  width: "100%",
  maxWidth: "340px",
  scrollSnapAlign: "start",
  flexShrink: 0,
});
