"use client";
import styled, { keyframes } from 'styled-components';

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
const slideInLeft = keyframes`
  from { opacity: 0; transform: translateX(-10px); }
  to   { opacity: 1; transform: translateX(0); }
`;
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
`;

/* ── CONTAINER & SIDEBAR ── */
export const Container = styled.div({
  position: 'relative',
  width: 'min(398px, 100%)',
  maxWidth: '398px',
  flexShrink: 0,
  minHeight: '900px',
  height: '100%',
  overflow: 'hidden',
  background: 'transparent',
  animation: `${fadeIn.getName()} 0.5s ease both`,
  '@media (max-width: 1024px)': { maxWidth: '100%' },
});

export const SidebarPanel = styled.div<{ $fullWidth?: boolean }>(({ $fullWidth }) => ({
  position: 'absolute',
  width: $fullWidth ? '100%' : 'calc(100% - 4px)',
  height: '492px',
  left: 0,
  top: '70px',
  background: '#1e1e1e',
}));

/* ── LOGO & LABELS ── */
export const Logo = styled.span({
  position: 'absolute',
  width: '40px',
  height: '31px',
  left: '32px',
  top: '19px',
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 700',
  fontWeight: 700,
  fontSize: '17px',
  letterSpacing: '0.04em',
  lineHeight: '105%',
  display: 'flex',
  alignItems: 'center',
  textAlign: 'center',
  color: '#d0d0d0',
  animation: `${fadeIn.getName()} 0.4s ease 0.1s both`,
});

export const Label = styled.p({
  position: 'absolute',
  left: '142px',
  top: '592px',
  margin: 0,
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 360',
  fontWeight: 360,
  fontSize: '10px',
  lineHeight: '170%',
  letterSpacing: '0.02em',
  display: 'flex',
  alignItems: 'center',
  whiteSpace: 'nowrap',
  color: '#888888',
});

/* ── DIVIDERS ── */
const VLine = styled.div({
  width: '1px',
  height: '100%',
  borderLeft: '1px dashed rgba(255,255,255,0.08)',
  pointerEvents: 'none',
});
const HLine = styled.div({
  width: '100%',
  borderTop: '1px dashed rgba(255,255,255,0.08)',
  pointerEvents: 'none',
});

export const Divider = styled.div({
  position: 'absolute',
  top: 0,
  left: '103px',
  width: '6px',
  height: '70px',
  display: 'flex',
  justifyContent: 'space-between',
  zIndex: 5,
});
export const DividerLineLeft = styled(VLine)({});
export const DividerLineRight = styled(VLine)({});

export const NavBorderBottom = styled(HLine)({
  position: 'absolute',
  top: '70px',
  left: 0,
  right: 0,
  pointerEvents: 'none',
  zIndex: 5,
});

export const RightBorder = styled.div<{ $integrated?: boolean }>(({ $integrated }) => ({
  position: 'absolute',
  top: 0,
  right: 0,
  width: $integrated ? '1px' : '4px',
  height: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  pointerEvents: 'none',
  zIndex: 5,
}));
export const RightBorderLineLeft = styled(VLine)({});
export const RightBorderLineRight = styled(VLine)({});

export const BottomDoubleLine = styled.div<{ $fullWidth?: boolean }>(({ $fullWidth }) => ({
  position: 'absolute',
  left: 0,
  top: '562px',
  width: $fullWidth ? '100%' : 'calc(100% - 4px)',
  height: '6px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  pointerEvents: 'none',
  zIndex: 5,
}));
export const BottomLine = styled(HLine)({});

/* ── BADGE & TAG BASE ── */
const HoverCard = styled.div({
  display: 'flex',
  alignItems: 'center',
  borderRadius: '50px',
  border: '1px dashed #5B5B5B',
  background: 'radial-gradient(#2b2b2b 0%, #343434 100%)',
  cursor: 'pointer',
  transition: 'border-color .25s, transform .25s',
  willChange: 'transform',
  '&:hover': { borderColor: '#7a7a7a', transform: 'translateY(-1px)' },
});

export const Badge = styled(HoverCard)({
  padding: '6px 12px',
  gap: '6px',
  width: '144px',
  height: '32px',
  position: 'absolute',
  left: '141px',
  top: '19px',
  animation: `${fadeIn.getName()} 0.4s ease 0.15s both`,
});

export const BadgeDot = styled.div({
  width: '7px',
  height: '7px',
  borderRadius: '50%',
  background: 'radial-gradient(#4dcdff 0%, #0791c8 100%)',
  flexShrink: 0,
  animation: `${pulse.getName()} 2.5s ease-in-out infinite`,
});

export const BadgeText = styled.span({
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 380',
  fontWeight: 380,
  fontSize: '11.5px',
  lineHeight: '165%',
  letterSpacing: '0.01em',
  color: '#aaaaaa',
});

export const TopTime = styled.span({
  position: 'absolute',
  top: '22px',
  right: '18px',
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 360',
  fontWeight: 360,
  fontSize: '11.5px',
  letterSpacing: '0.025em',
  lineHeight: '170%',
  color: '#666666',
  zIndex: 6,
  userSelect: 'none',
  animation: `${fadeIn.getName()} 0.4s ease 0.2s both`,
});

export const Tag = styled(HoverCard)({ padding: '4px 11px', gap: '8px', height: '25px' });
export const TagLabel = styled.span({
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 380',
  fontWeight: 380,
  fontSize: '10px',
  letterSpacing: '0.02em',
  lineHeight: '170%',
  color: '#A0A0A0',
});

/* ── HERO & CONTENT ── */
export const HeroWrapper = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  position: 'relative',
  width: '340px',
  minHeight: '415px',
  height: 'auto',
  left: '32px',
  top: '106px',
  animation: `${fadeInUp.getName()} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both`,
});

export const HeadlineBlock = styled.div({ display: 'flex', flexDirection: 'column', gap: '26px', width: '340px', height: '327px' });

export const HeadlineText = styled.h1({
  margin: 0,
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 280',
  fontWeight: 280,
  fontSize: '37px',
  lineHeight: '112%',
  color: '#707070',
  letterSpacing: '-0.025em',
});

export const HeadlineEmphasis = styled.span({
  fontStyle: 'italic',
  fontVariationSettings: '"wght" 300',
  color: '#e8e8e8',
  letterSpacing: '-0.03em',
});

export const CTABlock = styled.div({ display: 'flex', flexDirection: 'column', gap: '28px', width: '340px', height: '138px' });

export const StoryBlock = styled.div({
  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '28px', width: '335px', height: '438px',
});

export const StoryParagraph = styled.p({
  margin: 0, width: '335px', height: '372px',
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 280', fontWeight: 280, fontSize: '25px', lineHeight: '128%', letterSpacing: '-0.025em', color: '#e8e8e8',
});

export const PricingBlock = styled.div({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '26px', width: '342px', height: '290px' });

export const PricingTitle = styled.h2({
  margin: 0, width: '342px',
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif",
  fontVariationSettings: '"wght" 280', fontStyle: 'italic', fontWeight: 280, fontSize: '28px', lineHeight: '120%', letterSpacing: '-0.02em', color: '#f0f0f0',
});

export const PricingList = styled.ul({
  margin: 0, paddingLeft: '28px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', width: '342px', minHeight: '160px',
  color: '#c8c8c8', fontFamily: "var(--font-switzer), 'Switzer', sans-serif", fontVariationSettings: '"wght" 300', fontWeight: 300, fontSize: '26px', lineHeight: '124%', letterSpacing: '-0.02em',
});

export const PricingItem = styled.li({ width: '342px' });

export const PricingLink = styled.a({
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif", fontVariationSettings: '"wght" 380',
  fontSize: '12px', lineHeight: '170%', letterSpacing: '0.01em', color: '#888888',
  textDecoration: 'underline', textUnderlineOffset: '3px', width: 'fit-content',
  transition: 'color 0.2s ease', '&:hover': { color: '#ffffff' },
});

export const PricingCTAWrap = styled.div({ width: '342px', height: '44px' });

/* ── TAGS COLUMN ── */
export const TagsColumn = styled.div({ display: 'flex', flexDirection: 'column', gap: '16px', width: '340px', height: '66px' });
export const TagRow = styled.div({ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', width: '340px', height: '25px' });

/* ── LOGOS ── */
export const LogoBase = styled.div<{ $width: string; $height: string; $src: string }>(
  ({ $width, $height, $src }) => ({
    width: $width, height: $height,
    background: `url(${$src}) center/contain no-repeat`,
    flex: 'none',
  })
);

export const LogosSection = styled.div({
  display: 'flex', flexDirection: 'column', width: '340px', height: '64px',
  animation: `${slideInLeft.getName()} 0.5s ease 0.2s both`,
});

export const LogoRow = styled.div({ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', width: '340px', height: '32px' });

export const MorePill = styled(HoverCard)({ borderRadius: '1000px', padding: '0px 9px', gap: '8px', width: '62px', height: '17px' });
export const MorePillInner = styled.div({ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '44px', height: '17px' });
export const MorePillLabel = styled.span({
  width: '44px', height: '17px',
  fontFamily: "var(--font-switzer), 'Switzer', sans-serif", fontVariationSettings: '"wght" 380', fontWeight: 380,
  fontSize: '10px', letterSpacing: '0.02em', lineHeight: '170%', color: '#A0A0A0',
});

/* ── WALL OF LOVE ── */
export const Section = styled.section({
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px',
  position: 'absolute', width: '340px', height: '206px', left: '32px', top: '627px',
  animation: `${fadeInUp.getName()} 0.5s ease 0.3s both`,
});
export const Article = styled.article({ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '340px', height: '182px', overflow: 'hidden' });
export const Nav = styled.nav({ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '6px', width: '76px', height: '6px' });
export const Dot = styled.span<{ $active?: boolean }>(({ $active }) => ({
  width: $active ? '14px' : '6px',
  height: '6px',
  borderRadius: '3px',
  background: $active ? '#888888' : '#333333',
  transition: 'width 0.3s ease, background 0.3s ease',
}));