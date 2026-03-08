"use client";
import styled from "styled-components";

// Wrapper ini yang nantinya menanggung bg-blur.
// Semua komponen child cukup pakai background: transparent.
export const BgBlurProvider = styled.div({
  position: "relative",
  minHeight: "100vh",
  isolation: "isolate",
  backgroundColor: "#1a1a1a",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    zIndex: -1,
    pointerEvents: "none",
    background: "url('/bg-blur.webp') center/cover no-repeat, #1a1a1a",
    backgroundBlendMode: "color-burn, normal",
  },
});
