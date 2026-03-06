"use client";
import { FONT } from '@/fonts';
import styled, { keyframes } from 'styled-components';

// ─── Assets (URL paths) ───────────────────────────────────────────────────────
const ASSETS = {
  // Icons
  iconArchive:            '/mobile-v2/icon-archive.png',
  iconArrowCircleUpRight: '/mobile-v2/icon-arrow-circle-up-right.png',
  iconArrowLeft:          '/mobile-v2/icon-arrow-left.png',
  iconArrowRight:         '/mobile-v2/icon-arrow-right.png',
  iconCamera:             '/mobile-v2/icon-camera.png',
  iconChevronDown:        '/mobile-v2/icon-chevron-down.png',
  iconFlagIndonesia:      '/mobile-v2/icon-flag-indonesia.png',
  iconGift:               '/mobile-v2/icon-gift.png',
  iconLogo:               '/mobile-v2/icon-logo.png',
  iconMenu:               '/mobile-v2/icon-menu.png',
  iconSearch:             '/mobile-v2/icon-search.png',
  iconShoppingCart:       '/mobile-v2/icon-shopping-cart.png',
  iconVectorDiagonal:     '/mobile-v2/icon-vector-diagonal.png',

  // Avatars
  avatar1: '/mobile-v2/photo-avatar-1.jpg',
  avatar2: '/mobile-v2/photo-avatar-2.jpg',
  avatar3: '/mobile-v2/photo-avatar-3.jpg',

  // Screens
  screenEditor3in1:          '/mobile-v2/screen-editor-3in1.png',
  screenScreenshotEditor:    '/mobile-v2/screen-screenshot-editor.png',
  screenScreenshotsOneClick: '/mobile-v2/screen-screenshots-one-click.png',

  // Misc
  blank: '/mobile-v2/_blank-1200x1200.png',
};

export { ASSETS };

// ─── Keyframes ────────────────────────────────────────────────────────────────
const orbPulse = keyframes`
  0%, 100% { opacity: 0.7; transform: translateX(-50%) scale(1); }
  50%       { opacity: 1;   transform: translateX(-50%) scale(1.08); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
`;

// ─── Page wrapper ─────────────────────────────────────────────────────────────
// Figma: grup — 1040×694px, background #161616
export const PageWrapper = styled.div`
  background: #161616;
  width: 1040px;
  min-height: 694px;
  position: relative;
  font-family: ${FONT.geist};
`;

// ─── Inner dark mode container ────────────────────────────────────────────────
// Figma: dark mode — 980×582px, left 30px, top 1476px (within outer page)
export const InnerContainer = styled.div`
  /* Hero */

width: 980px;
height: 992.93px;

background: #090D16;

/* Inside auto layout */
flex: none;
order: 0;
align-self: stretch;
flex-grow: 0;
z-index: 0;

`;

// ─── Hero ─────────────────────────────────────────────────────────────────────
// Figma: Hero — 980×992.93px, background #090D16
export const Hero = styled.div`
  position: relative;
  width: 980px;
  height: 992.93px;
  overflow: hidden;
  background: #090D16;
`;

// ─── Background texture grid ──────────────────────────────────────────────────
export const TextureGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 65px 65px;
  pointer-events: none;
  z-index: 0;
`;

// ─── Purple glow orb ──────────────────────────────────────────────────────────
// Figma Ellipse 43451: 498.15×498.15px, left calc(50%−498.15px/2+17.93px), top 141.36px
// background rgba(151,126,245,0.5), filter blur(102.083px)
export const GlowOrb = styled.div`
  position: absolute;
  width: 498.15px;
  height: 498.15px;
  left: calc(50% - 498.15px / 2 + 17.93px);
  top: 141.36px;
  background: radial-gradient(ellipse, rgba(151, 126, 245, 0.5) 0%, transparent 70%);
  filter: blur(102.083px);
  pointer-events: none;
  z-index: 0;
  animation: ${orbPulse} 4s ease-in-out infinite;
`;

// ─── Glow beams ───────────────────────────────────────────────────────────────
// Figma Rectangle 40350 / 40349: 610.36×49.18px, left 188.51px, top 539.53px, blur 30.625px
export const GlowBeam = styled.div`
  position: absolute;
  width: 610.36px;
  height: 49.18px;
  left: 188.51px;
  top: 539.53px;
  background: #7305FF;
  filter: blur(30.625px);
  opacity: 0.8;
  pointer-events: none;
  z-index: 0;
`;

export const GlowBeamWhite = styled.div`
  position: absolute;
  width: 610.36px;
  height: 49.18px;
  left: 188.51px;
  top: 539.53px;
  background: rgba(255, 255, 255, 0.4);
  filter: blur(30.625px);
  pointer-events: none;
  z-index: 0;
`;

// ─── Texture pattern ──────────────────────────────────────────────────────────
// Figma Pattern: 1215.7×725.74px, centered, top 220.71px
// Contains Pixels (1045.27×585.06px, centered) with 16 texture tiles
export const Pattern = styled.div`
  position: absolute;
  width: 1215.7px;
  height: 725.74px;
  left: calc(50% - 1215.7px / 2 - 0.01px);
  top: 220.71px;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
`;

// Figma pixels: 1045.27×585.06px, centered in Pattern
export const Pixels = styled.div`
  position: absolute;
  width: 1045.27px;
  height: 585.06px;
  left: calc(50% - 1045.27px / 2);
  top: calc(50% - 585.06px / 2);
`;

// Figma Group 48097132: wraps all 16 texture tiles
export const TextureTileGroup = styled.div`
  position: absolute;
  left: -1.35%;
  right: -1.29%;
  top: -1.28%;
  bottom: -1.35%;
`;

// Individual texture tile — normal (no transform)
export const TextureTile = styled.div<{
  $left: string; $right: string; $top: string; $bottom: string; $mirror?: boolean;
}>`
  position: absolute;
  left: ${p => p.$left};
  right: ${p => p.$right};
  top: ${p => p.$top};
  bottom: ${p => p.$bottom};
  background-image: url('/assets/mobile-v2/icon-vector-diagonal.png');
  background-size: cover;
  background-repeat: no-repeat;
  ${p => p.$mirror ? 'transform: matrix(-1, 0, 0, 1, 0, 0);' : ''}
  opacity: 0.08;
`;

// ─── Group 91 — bottom glow ellipses ──────────────────────────────────────────
// Figma: 829.77×327.59px, centered, top 495.89px, rotate(-180deg)
export const GlowGroup91 = styled.div`
  position: absolute;
  width: 829.77px;
  height: 327.59px;
  left: calc(50% - 829.77px / 2 - 0.01px);
  top: 495.89px;
  pointer-events: none;
  z-index: 0;
`;

// Ellipse 6 — largest purple: 477.12×239.95px
export const GlowE6 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 477.12px;
  height: 239.95px;
  left: calc(50% - 477.12px / 2 - 4.3px);
  top: 512.69px;
  background: rgba(115, 5, 255, 0.7);
  filter: blur(38.8598px);
  transform: rotate(-180deg);
`;

// Ellipse 2 — mid purple: 352.05×250.5px
export const GlowE2 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 352.05px;
  height: 250.5px;
  left: calc(50% - 352.05px / 2 - 3.26px);
  top: 495.89px;
  background: rgba(85, 5, 255, 0.65);
  filter: blur(38.8598px);
  transform: rotate(-180deg);
`;

// Ellipse 1 — AF04FF: 380.04×243.82px
export const GlowE1 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 380.04px;
  height: 243.82px;
  left: calc(50% - 380.04px / 2 - 6.43px);
  top: 512.69px;
  background: #AF04FF;
  opacity: 0.5;
  filter: blur(26.6868px);
  transform: rotate(-180deg);
`;

// Ellipse 5 — white core: 234.7×129.19px
export const GlowE5 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 234.7px;
  height: 129.19px;
  left: calc(50% - 234.7px / 2 + 0.34px);
  top: 524.13px;
  background: #FFFFFF;
  filter: blur(12.1583px);
  transform: rotate(-180deg);
`;

// Ellipse 3 — white bar: 361.08×70.15px
export const GlowE3 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 361.08px;
  height: 70.15px;
  left: 314.32px;
  top: 530.38px;
  background: rgba(255, 255, 255, 0.3);
  filter: blur(13.4161px);
  transform: rotate(-180deg);
`;

// Ellipse 4 — white center: 189×145.45px
export const GlowE4 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 189px;
  height: 145.45px;
  left: calc(50% - 189px / 2 - 6.59px);
  top: 527.6px;
  background: #E1E1E1;
  filter: blur(23.3335px);
  transform: rotate(-180deg);
`;

// Ellipse 7 — grey left: 251.44×194.37px
export const GlowE7 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 251.44px;
  height: 194.37px;
  left: 202.81px;
  top: 538.71px;
  background: #E1E1E1;
  opacity: 0.5;
  filter: blur(26.6868px);
  transform: rotate(-180deg);
`;

// Ellipse 9 — grey right: 251.44×194.37px
export const GlowE9 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 251.44px;
  height: 194.37px;
  left: 500.7px;
  top: 549.14px;
  background: #E1E1E1;
  opacity: 0.5;
  filter: blur(26.6868px);
  transform: rotate(-180deg);
`;

// Ellipse 11 — left purple: 352.05×289.63px
export const GlowE11 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 352.05px;
  height: 289.63px;
  left: calc(50% - 352.05px / 2 - 238.87px);
  top: 533.85px;
  background: rgba(85, 5, 255, 0.21);
  filter: blur(38.8598px);
  transform: rotate(-180deg);
`;

// Ellipse 12 — right purple: 262.69×216.01px
export const GlowE12 = styled.div`
  box-sizing: border-box;
  position: absolute;
  width: 262.69px;
  height: 216.01px;
  left: calc(50% - 262.69px / 2 + 283.53px);
  top: 545.31px;
  background: rgba(85, 5, 255, 0.25);
  filter: blur(38.8598px);
  transform: rotate(-180deg);
`;

// ─── Hero fade overlay ────────────────────────────────────────────────────────
// Figma Rectangle 40348: 980×381.43px, left 0.31px, top 611px
// gradient rgba(9,13,22,0) → #090D16 at 72.75%
export const HeroFade = styled.div`
  position: absolute;
  width: 980px;
  height: 381.43px;
  left: 0.31px;
  top: 611px;
  background: linear-gradient(180deg, rgba(9, 13, 22, 0) 0%, #090D16 72.75%);
  pointer-events: none;
  z-index: 1;
`;

// ─── Navbar ───────────────────────────────────────────────────────────────────
// Figma: Frame 1321313976 (inferred from desktop layout)
// Top nav row inside the 980px hero
export const Navbar = styled.nav`
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 54.4444px;
  height: 87.11px;
  width: 100%;
  box-sizing: border-box;
`;

// Figma: ACEB Logo — gap 5.44px
export const NavLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 5.44px;
`;

// Figma: image — 19.83×26.97px (Group 76 mark dimensions at desktop scale)
export const NavLogoMark = styled.div`
  width: 19.83px;
  height: 26.97px;
  flex-shrink: 0;
  svg { width: 100%; height: 100%; }
  img { width: 19.83px; height: 26.97px; object-fit: contain; }
`;

// Figma: Logotype — Clash Display 700, 18.0085px, uppercase, gradient
export const NavLogoText = styled.span`
  font-family: 'Clash Display', ${FONT.spaceGrotesk};
  font-weight: 700;
  font-size: 18.0085px;
  line-height: 80%;
  text-transform: uppercase;
  background: linear-gradient(90deg, rgba(153, 153, 153, 0) 8%, #ffffff 70.5%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
`;

// Nav links row
export const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 32.67px;
  list-style: none;
  margin: 0;
  padding: 0;

  a {
    font-family: ${FONT.geist};
    font-size: 10.8889px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: -0.01em;
    color: #E9E9E9;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.2s;
    &:hover { color: #B08AF5; }
  }
`;

export const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16.33px;
`;

// Figma: Input-Search input (desktop nav region selector)
// Border 0.680556px solid #5B5B5B, border-radius 5.44444px
export const NavRegion = styled.div`
  display: flex;
  align-items: center;
  gap: 4.08px;
  padding: 8.84px 10.89px;
  border: 0.680556px solid #5B5B5B;
  border-radius: 5.44444px;
  font-size: 9.52px;
  color: #fff;
  font-family: ${FONT.geist};
  cursor: pointer;
  height: 34.03px;
  box-sizing: border-box;

  svg { flex-shrink: 0; }
  img { width: 16.33px; height: 16.33px; object-fit: contain; flex-shrink: 0; }
`;

// Figma: Button/Primary/Default — gradient, shadow, border-radius 5.44444px
// padding 9.52778px 10.8889px
export const NavCartBtn = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 9.52778px 10.8889px;
  height: 34.03px;
  background: linear-gradient(180deg, #7305FF 20.53%, #B08AF5 134.75%);
  border: 0.680556px solid rgba(255, 255, 255, 0.2);
  box-shadow:
    0px 2.72222px 6.80556px rgba(0, 0, 0, 0.16),
    0px 0px 0px 0.680556px #DAD4F4;
  border-radius: 5.44444px;
  cursor: pointer;
  transition: transform 0.15s;
  box-sizing: border-box;
  &:hover { transform: scale(1.05); }

  svg { flex-shrink: 0; }
  img { width: 16.33px; height: 16.33px; object-fit: contain; }
`;

// ─── Hero content ─────────────────────────────────────────────────────────────
// Figma Frame 2085661506: flex-col, gap 10.89px, 666.33×346.9px, centered
// top: 132.97px in Hero
export const HeroContent = styled.div`
  position: absolute;
  width: 666.33px;
  left: calc(50% - 666.33px / 2);
  top: 132.97px;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10.89px;
`;

// ─── Social proof pill ────────────────────────────────────────────────────────
// Figma PH: padding 5.44444px 10.8889px 5.44444px 5.44444px
// gap 7.49px, width 189.92px, height 33.23px
// background rgba(115,5,255,0.14), backdrop-filter blur(5.44444px)
// border-radius 67.375px
export const SocialProof = styled.div`
  display: flex;
  align-items: center;
  gap: 7.49px;
  padding: 5.44444px 10.8889px 5.44444px 5.44444px;
  width: 189.92px;
  height: 33.23px;
  background: rgba(115, 5, 255, 0.14);
  backdrop-filter: blur(5.44444px);
  border-radius: 67.375px;
  border: 0.5px solid rgba(115, 5, 255, 0.3);
  box-sizing: border-box;
`;

export const Avatars = styled.div`
  display: flex;
`;

// Figma Ellipse 6: 22.34×22.34px, border 0.680556px solid white
export const Avatar = styled.div`
  width: 22.34px;
  height: 22.34px;
  border-radius: 50%;
  border: 0.680556px solid #ffffff;
  margin-left: -5.45px;
  overflow: hidden;
  flex-shrink: 0;
  background: #D9D9D9;
  &:first-child { margin-left: 0; }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

// Figma: font-size 10.8889px, Geist 400, line-height 135%
export const SocialProofText = styled.span`
  font-family: ${FONT.geist};
  font-size: 10.8889px;
  font-weight: 400;
  line-height: 135%;
  color: #fff;
  white-space: nowrap;
`;

export const HeadingWrapper = styled.div`
  position: relative;
  width: 100%;
`;

// ─── Decorative arrow pills ───────────────────────────────────────────────────
// Mobile: 10.49×13.34px → Desktop ×2.972: ~31.18×39.64px
// border-radius 25.4748 × 2.972 = 75.72px
export const DecoArrow = styled.div<{ $delay?: string }>`
  position: absolute;
  width: 31.18px;
  height: 39.64px;
  background: #8F11F6;
  border-radius: 75.72px;
  box-shadow:
    9.18px 9.18px 18.36px rgba(62, 135, 248, 0.4),
    inset 3.06px 3.06px 12.23px rgba(255, 255, 255, 0.4);
  pointer-events: none;
  z-index: 6;
  animation: ${float} 3s ease-in-out infinite;
  animation-delay: ${(props) => props.$delay || '0s'};
`;

// HeroContent centered in 980px: left edge = (980 - 666.33) / 2 = 156.84px
// Left pill: left of content, top ~420px
// Right pill: right of content, top ~440px
export const DecoArrowLeft = styled(DecoArrow)`
  left: 120px;
  top: 420px;
  transform: matrix(0.23, 0.97, -0.99, 0.15, 0, 0);
`;

export const DecoArrowRight = styled(DecoArrow)`
  left: 840px;
  top: 440px;
  transform: matrix(-0.23, 0.97, 0.99, 0.15, 0, 0);
`;

// ─── Hero heading ─────────────────────────────────────────────────────────────
// Figma: font-size 49px, Space Grotesk 700, line-height 120%
// letter-spacing -0.04em, gradient #FFF 51.61% → #090D16 206.44%
export const HeroHeading = styled.h1`
  font-family: ${FONT.spaceGrotesk};
  font-weight: 700;
  font-size: 49px;
  line-height: 120%;
  text-align: center;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, #ffffff 51.61%, #090D16 206.44%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  width: 666.33px;
  margin: 0;
`;

export const CryptoWord = styled.span`
  background: linear-gradient(90deg, #9B59F5, #C084FC);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

// Figma: font-size 11.9778px, Geist 400, line-height 19px (≈160%), width 498.85px
export const HeroDesc = styled.p`
  font-family: ${FONT.geist};
  font-size: 11.9778px;
  font-weight: 400;
  line-height: 19px;
  text-align: center;
  color: #D8D8D8;
  width: 498.85px;
  margin: 0;
`;

// ─── Search ───────────────────────────────────────────────────────────────────
// Figma Frame 2147225330: 533.56×89.5px, col, gap 17.69px
export const SearchContainer = styled.div`
  width: 533.56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 17.69px;
`;

// Figma Rectangle 34624419: 533.56×47.64px
// border 0.680556px solid #434343, border-radius 8.16667px
export const SearchBar = styled.div`
  width: 533.56px;
  height: 47.64px;
  position: relative;
  display: flex;
  align-items: center;
  background: #090D16;
  border: 0.680556px solid #434343;
  border-radius: 8.16667px;
  overflow: hidden;
  box-sizing: border-box;
`;

// Figma: font-size 12.25px, Space Grotesk 400, line-height 16px, left 13.61px
export const SearchInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  padding: 0 13.61px;
  font-family: ${FONT.spaceGrotesk};
  font-size: 12.25px;
  color: #fff;
  &::placeholder { color: rgba(255, 255, 255, 0.4); }
`;

// Figma Button/Primary: 38.11×34.03px, padding 9.52778px 10.8889px
// left 487.28px, top 6.8px, border-radius 5.44444px
export const SearchBtn = styled.div`
  width: 38.11px;
  height: 34.03px;
  margin: 6.8px;
  background: linear-gradient(180deg, #7305FF 20.53%, #B08AF5 134.75%);
  border: 0.680556px solid rgba(255, 255, 255, 0.2);
  box-shadow:
    0px 2.72222px 6.80556px rgba(0, 0, 0, 0.16),
    0px 0px 0px 0.680556px #DAD4F4;
  border-radius: 5.44444px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s;
  &:hover { transform: scale(1.05); }

  svg { flex-shrink: 0; }
  img { width: 16.33px; height: 16.33px; object-fit: contain; }
`;

// ─── Filter tags ──────────────────────────────────────────────────────────────
// Desktop scale: gap ~5.44px, same proportional to mobile
export const FilterTags = styled.div`
  display: flex;
  gap: 5.44px;
  flex-wrap: nowrap;
  overflow-x: auto;
  scrollbar-width: none;
  width: 100%;
  justify-content: center;
  &::-webkit-scrollbar { display: none; }
`;

// Desktop: padding ~4.08px 8.16px, border-radius 42.22px, font-size 12.25px
export const Tag = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4.08333px 8.16667px;
  background: #191919;
  border-radius: 42.2222px;
  font-family: ${FONT.spaceGrotesk};
  font-size: 12.25px;
  color: #B8B8B8;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  flex-shrink: 0;
  border: 0.680556px solid transparent;

  &:hover {
    background: rgba(115, 5, 255, 0.15);
    color: #fff;
    border-color: rgba(115, 5, 255, 0.4);
  }
`;

// ─── Cards section ────────────────────────────────────────────────────────────
// Figma Group 1000011108 desktop: proportionally scaled from mobile
// Mobile CardsSection: 205.58×69.06px at top 170.92px
// Scale factor: 329.81 → 980 ≈ ×2.972
// Cards centered, sitting above the glow beams (top ~508px in Hero)
export const CardsSection = styled.div`
  position: absolute;
  width: 611px;
  left: calc(50% - 611px / 2);
  top: 508px;
  height: 205px;
  z-index: 2;
  overflow: visible;
`;

// ─── Gift cards ───────────────────────────────────────────────────────────────
// Mobile: 56.23×60.83px, padding 4.36652px → Desktop ×2.972:
// ≈ 167×180px, padding ~13px, border-radius ~13px
const GiftCardBase = styled.div`
  background: #ffffff;
  border-radius: 12.97px;
  padding: 12.97px;
  width: 167.1px;
  height: 180.8px;
  box-shadow: 9.52px 0px 43.52px rgba(38, 91, 172, 0.3);
  display: flex;
  flex-direction: column;
  gap: 8.12px;
  position: absolute;
  transition: box-shadow 0.3s ease;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    box-shadow: 9.52px 0px 72px rgba(115, 5, 255, 0.4);
    z-index: 20;
  }
`;

export const GiftCardLeft = styled(GiftCardBase)`
  left: 0px;
  top: 1.34px;
  transform: rotate(8.65deg);
  &:hover { transform: rotate(8.65deg) scale(1.04); }
`;

export const GiftCardCenter = styled(GiftCardBase)`
  left: 226.5px;
  top: 24.5px;
  &:hover { transform: scale(1.04) translateY(-6px); }
`;

export const GiftCardRight = styled(GiftCardBase)`
  left: 418.4px;
  top: 0px;
  transform: rotate(-8.65deg);
  &:hover { transform: rotate(-8.65deg) scale(1.04); }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 6.81px;
  width: 100%;
`;

// Mobile CardIcon: 9.16px → Desktop: ~27.22px (matches Figma Mark size)
export const CardIcon = styled.div<{ $bg?: string }>`
  width: 27.22px;
  height: 27.22px;
  border-radius: 50%;
  background: ${(props) => props.$bg || '#50AF95'};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg { flex-shrink: 0; }
  img { width: 13.61px; height: 13.61px; object-fit: contain; }
`;

// Mobile 3.8207px → Desktop ~11.35px
export const CardTitle = styled.span`
  font-family: ${FONT.manrope};
  font-weight: 500;
  font-size: 11.35px;
  line-height: 94%;
  letter-spacing: -0.03em;
  color: #3E87F8;
`;

// Mobile 3.27489px → Desktop ~9.73px
export const CardSubtitle = styled.p`
  font-family: ${FONT.manrope};
  font-weight: 500;
  font-size: 9.73px;
  line-height: 130%;
  letter-spacing: -0.01em;
  color: rgba(0, 0, 0, 0.4);
  margin: 0;
`;

// Mobile gap 2.18px → Desktop ~6.48px
export const CardImages = styled.div`
  display: flex;
  gap: 6.48px;
  align-items: flex-start;
  align-self: stretch;
`;

// Mobile 30.02px height → Desktop ~89.2px
export const CardImg = styled.div`
  flex: 1;
  height: 89.2px;
  border-radius: 3.24px;
  overflow: hidden;
  background: #e5e5e5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

// ─── Logo bar ─────────────────────────────────────────────────────────────────
// Figma Frame 141: padding 29.9444px 54.4444px, gap 30.62px
// width 980px, height 87.11px, bottom 0.49px
export const LogoBar = styled.div`
  position: absolute;
  bottom: 0.49px;
  left: calc(50% - 980px / 2);
  width: 980px;
  height: 87.11px;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 29.9444px 54.4444px;
  border-top: 0.5px solid rgba(255, 255, 255, 0.06);
  box-sizing: border-box;
`;

// Figma Fictional Company Logo: gap 5.44px
export const LogoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5.44px;
  opacity: 0.6;
  transition: opacity 0.2s;
  cursor: pointer;
  &:hover { opacity: 1; }
`;

// Figma: MarketSavy — Satoshi 700, 21.7778px, line-height 90%, letter-spacing -1.36111px
export const LogoItemText = styled.span`
  font-family: ${FONT.satoshi};
  font-size: 21.7778px;
  font-weight: 700;
  line-height: 90%;
  letter-spacing: -1.36111px;
  color: #fff;
  white-space: nowrap;
`;

// Figma Logotype: Satoshi 700, 21.7778px, line-height 110%, gradient D9D9D9 → transparent 83.2%
export const LogoItemTextGradient = styled.span`
  font-family: ${FONT.satoshi};
  font-size: 21.7778px;
  font-weight: 700;
  line-height: 110%;
  letter-spacing: -1.36111px;
  background: linear-gradient(90deg, #D9D9D9 0%, rgba(115, 115, 115, 0) 83.2%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
`;

// ─── SVG Icon Components (desktop-scaled) ─────────────────────────────────────

/** ACEB logo diamond mark — navbar */
export const IconAcebLogo = () => (
  <svg viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="19.83" height="26.97">
    <path d="M9 0L18 8L9 16L0 8L9 0Z" fill="#832AFC"/>
  </svg>
);

/** Shopping cart — navbar (Figma: 16.33px icon inside 34.03px button) */
export const IconCart = ({ width = 16.33, height = 16.33 }) => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <path d="M1 1H3L4.5 9H10.5L12 4H3.5" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="5" cy="11.5" r="1" fill="white"/>
    <circle cx="10" cy="11.5" r="1" fill="white"/>
  </svg>
);

/** Chevron down — region selector */
export const IconChevronDown = ({ width = 13.61, height = 13.61 }) => (
  <svg viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <path d="M2.5 4L5 6.5L7.5 4" stroke="white" strokeWidth="0.9" strokeLinecap="round"/>
  </svg>
);

/** Search icon — search bar (Figma: search 16.33px) */
export const IconSearch = ({ width = 16.33, height = 16.33 }) => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <circle cx="6" cy="6" r="4.5" stroke="white" strokeWidth="1.36111"/>
    <path d="M9.5 9.5L12.5 12.5" stroke="white" strokeWidth="1.36111" strokeLinecap="round"/>
  </svg>
);

/** Gift icon (Figma: gift, 16.33px) */
export const IconGift = ({ width = 16.33, height = 16.33 }) => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <rect x="2" y="5" width="10" height="7" rx="1" stroke="white" strokeWidth="0.9"/>
    <path d="M5 5V4a2 2 0 014 0v1" stroke="white" strokeWidth="0.9"/>
    <path d="M7 1.5C7 1.5 5 3 5 4.5h4C9 3 7 1.5 7 1.5Z" stroke="white" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="7" y1="5" x2="7" y2="12" stroke="white" strokeWidth="0.7"/>
  </svg>
);

/** Camera icon (Figma: camera, 16.33px) */
export const IconCamera = ({ width = 16.33, height = 16.33 }) => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <rect x="1" y="4" width="12" height="8" rx="1.5" stroke="white" strokeWidth="0.9"/>
    <circle cx="7" cy="8" r="2.2" stroke="white" strokeWidth="0.9"/>
    <path d="M4.5 4V3a1 1 0 011-1h3a1 1 0 011 1v1" stroke="white" strokeWidth="0.8"/>
    <circle cx="11" cy="6" r="0.6" fill="white"/>
  </svg>
);

/** Archive icon (Figma: archive, 16.33px) */
export const IconArchive = ({ width = 16.33, height = 16.33 }) => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" width={width} height={height}>
    <rect x="1" y="1" width="12" height="3" rx="0.8" stroke="white" strokeWidth="0.9"/>
    <path d="M2 4v7.5a1 1 0 001 1h8a1 1 0 001-1V4" stroke="white" strokeWidth="0.9"/>
    <path d="M5 7.5h4" stroke="white" strokeWidth="0.9" strokeLinecap="round"/>
  </svg>
);

// ─── Logo mark SVGs (desktop 27.22px container) ───────────────────────────────

/**
 * dataBites — Group 85
 * Figma: 27.22×27.22px container, marks inside:
 * Rectangle 80: 4.63×4.63 at (15.93, 6.67)
 * Rectangle 81/82: 4.63×4.63 at (11.3, 11.3)
 * Rectangle 83: 4.63×4.63 at (15.93, 15.92)
 * Rectangle 84: 4.63×4.63 at (11.3, 20.55)
 * Rectangle 86: 4.63×4.63 at (6.67, 20.55)
 * Rectangle 79: 4.63×4.63 at (11.3, 2.04)
 * Subtract: 4.63×4.63 at (6.67, 2.04) #FFFFFF
 * Rectangle 85: 4.63×4.63 at (6.67, 2.04) #7DD3FC
 */
export const LogoDataBites = () => (
  <svg width="27.22" height="27.22" viewBox="0 0 27.22 27.22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6.67"  y="2.04"  width="4.63" height="4.63" fill="#7DD3FC"/>
    <rect x="11.3"  y="2.04"  width="4.63" height="4.63" fill="#FFFFFF"/>
    <rect x="15.93" y="6.67"  width="4.63" height="4.63" fill="#FFFFFF"/>
    <rect x="11.3"  y="11.3"  width="4.63" height="4.63" fill="#FFFFFF"/>
    <rect x="15.93" y="15.92" width="4.63" height="4.63" fill="#FFFFFF"/>
    <rect x="11.3"  y="20.55" width="4.63" height="4.63" fill="#FFFFFF"/>
    <rect x="6.67"  y="20.55" width="4.63" height="4.63" fill="#FFFFFF"/>
  </svg>
);

/**
 * MarketSavy — Group 79
 * Figma: 27.22×27.22px container
 * Rectangle 68: 7×7 at (1.75, 14.78), border-radius 16.3333px
 * Rectangle 69: 7×11.67 at (10.11, 10.11), border-radius 16.3333px
 * Rectangle 70: 7×7 at (10.11, 8.95), border-radius 16.3333px
 * Rectangle 71: 7×16.33 at (18.47, 5.45), border-radius 16.3333px
 * Rectangle 72: 7×7 at (18.47, 5.45), border-radius 16.3333px
 */
export const LogoMarketSavy = () => (
  <svg width="27.22" height="27.22" viewBox="0 0 27.22 27.22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1.75"  y="14.78" width="7" height="7"     rx="16.3333" fill="#FFFFFF"/>
    <rect x="10.11" y="8.95"  width="7" height="12.83" rx="16.3333" fill="#FFFFFF"/>
    <rect x="18.47" y="5.45"  width="7" height="16.33" rx="16.3333" fill="#FFFFFF"/>
  </svg>
);

/**
 * EpicDev — Group 82/83
 * Figma: 27.22×27.22px container, inside Group 83 at (2.72, 2.72), 21.78×21.78px
 * Rectangle 75: 10.89×10.89 at (2.72, 8.17), border 1.36111px solid white
 * Rectangle 76: 10.89×10.89 at (2.72, 13.61), mirrored
 * Rectangle 77: 10.89×10.89 at (13.61, 2.72), mirrored
 * Rectangle 78: 10.89×10.89 at (13.61, 8.17), border 1.36111px solid white
 */
export const LogoEpicDev = () => (
  <svg width="27.22" height="27.22" viewBox="0 0 27.22 27.22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.72"  y="8.17"  width="10.89" height="10.89" stroke="#FFFFFF" strokeWidth="1.36111"/>
    <rect x="2.72"  y="13.61" width="10.89" height="10.89" stroke="#FFFFFF" strokeWidth="1.36111" transform="matrix(-1,0,0,1,27.22,0)"/>
    <rect x="13.61" y="2.72"  width="10.89" height="10.89" stroke="#FFFFFF" strokeWidth="1.36111" transform="matrix(-1,0,0,1,27.22,0)"/>
    <rect x="13.61" y="8.17"  width="10.89" height="10.89" stroke="#FFFFFF" strokeWidth="1.36111"/>
  </svg>
);

/**
 * Logotype — Group 76
 * Figma: 27.22×27.22px container, Group inside at (3.7, 0.12), 19.83×26.97px
 * Ellipse 59 Stroke top: left 13.57%, right 13.58%, top 0.46%, bottom 26.69%
 * Ellipse 59 Stroke bot: left 13.57%, right 13.58%, top 26.68%, bottom 0.47%
 * Converting % to absolute within 19.83×26.97: two vertically-stacked ellipses
 */
export const LogoLogotype = () => (
  <svg width="27.22" height="27.22" viewBox="0 0 27.22 27.22" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* top ellipse: fills top ~73.31% of inner group height */}
    <ellipse cx="13.61" cy="7.63"  rx="8.23" ry="6.53" fill="#FFFFFF"/>
    {/* bottom ellipse: fills bottom ~73.32% */}
    <ellipse cx="13.61" cy="19.59" rx="8.23" ry="6.53" fill="#FFFFFF"/>
  </svg>
);