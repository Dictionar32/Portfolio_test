"use client";
import styled from "styled-components";

// Wrapper ini yang nantinya menanggung bg-blur.
// Semua komponen child cukup pakai background: transparent.
export const BgBlurProvider = styled.div({
  position: "relative",
  background: "url('/bg-blur.webp') center/cover no-repeat, #1a1a1a",
  backgroundBlendMode: "color-burn, normal",
});