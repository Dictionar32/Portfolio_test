"use client";
import { FONT } from '@/fonts';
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
export const Container = styled.div<{ $integrated?: boolean }>(({ $integrated }) => ({
  position: 'relative',
  width: 'min(398px, 100%)',
  maxWidth: '398px',
  flexShrink: 0,
  height: $integrated ? '100%' : 'auto',
  overflow: $integrated ? 'hidden' : 'visible',
  background: 'transparent',
  display: 'flex',
  flexDirection: 'column',
  paddingBottom: 0,
  animation: `${fadeIn.getName()} 0.5s ease both`,
  '@media (max-width: 1024px)': { maxWidth: '100%' },
}));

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
  fontFamily: FONT.switzer,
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
  position: 'relative',
  alignSelf: 'center',
  margin: '0 auto',
  fontFamily: FONT.switzer,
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

export const TestimonialsWrap = styled.div({
  width: '100%',
  marginTop: '20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  paddingTop: 0,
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
  position: 'relative',
  left: 'auto',
  top: 'auto',
  width: $fullWidth ? '100%' : 'calc(100% - 4px)',
  height: '6px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  pointerEvents: 'none',
  marginTop: '26px',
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
  fontFamily: FONT.switzer,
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
  fontFamily: FONT.switzer,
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

export const Tag = styled(HoverCard)({ padding: '4px 11px', gap: '8px', height: '25px', flexShrink: 0 });
export const TagLabel = styled.span({
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 380',
  fontWeight: 380,
  fontSize: '10px',
  letterSpacing: '0.02em',
  lineHeight: '170%',
  color: '#A0A0A0',
});

/* ── HERO & CONTENT ── */
export const HeroWrapper = styled.div<{ $view?: string }>(({ $view }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  position: 'relative',
  width: '340px',
  maxWidth: 'calc(100% - 58px)',
  minHeight: '415px',
  height: 'auto',
  margin: '106px 0 0 32px',
  marginBottom: $view === 'About' || $view === 'Pricing' ? '14px' : 0,
  animation: `${fadeInUp.getName()} 0.45s cubic-bezier(0.22, 1, 0.36, 1) both`,
}));

export const HeadlineBlock = styled.div({ display: 'flex', flexDirection: 'column', gap: '26px', width: '100%' });

export const HeadlineText = styled.h1({
  margin: 0,
  fontFamily: FONT.switzer,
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

export const CTABlock = styled.div({ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' });

export const StoryBlock = styled.div({
  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px', width: '100%', maxWidth: '335px',
});

export const StoryParagraph = styled.p({
  margin: 0, width: '100%', maxWidth: '335px',
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 280', fontWeight: 280, fontSize: '20px', lineHeight: '135%', letterSpacing: '-0.02em', color: '#e8e8e8',
});

export const PricingBlock = styled.div({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '26px', width: '100%', maxWidth: '342px' });

export const PricingTitle = styled.h2({
  margin: 0, width: '100%',
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 280', fontStyle: 'italic', fontWeight: 280, fontSize: '28px', lineHeight: '120%', letterSpacing: '-0.02em', color: '#f0f0f0',
});

export const PricingList = styled.ul({
  margin: 0, paddingLeft: '28px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', width: '100%',
  color: '#c8c8c8', fontFamily: FONT.switzer, fontVariationSettings: '"wght" 300', fontWeight: 300, fontSize: '26px', lineHeight: '124%', letterSpacing: '-0.02em',
});

export const PricingItem = styled.li({ width: '100%' });

export const PricingLink = styled.a({
  fontFamily: FONT.switzer, fontVariationSettings: '"wght" 380',
  fontSize: '12px', lineHeight: '170%', letterSpacing: '0.01em', color: '#888888',
  textDecoration: 'underline', textUnderlineOffset: '3px', width: 'fit-content',
  transition: 'color 0.2s ease', '&:hover': { color: '#ffffff' },
});

export const PricingCTAWrap = styled.div({ width: '100%', maxWidth: '342px' });

/* ── TAGS COLUMN ── */
export const TagsColumn = styled.div({ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '340px' });
export const TagRow = styled.div({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  maxWidth: '340px',
  flexWrap: 'nowrap',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
});

/* ── LOGOS ── */
export const LogoBase = styled.div<{ $width: string; $height: string; $src: string }>(
  ({ $width, $height, $src }) => ({
    width: $width, height: $height,
    background: `url(${$src}) center/contain no-repeat`,
    flex: 'none',
  })
);

export const LogosSection = styled.div({
  display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '340px',
  animation: `${slideInLeft.getName()} 0.5s ease 0.2s both`,
});

export const LogoRow = styled.div({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  maxWidth: '340px',
  minHeight: '32px',
  flexWrap: 'nowrap',
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
});

export const MorePill = styled(HoverCard)({ borderRadius: '1000px', padding: '0px 9px', gap: '8px', minWidth: '62px', height: '17px', flexShrink: 0 });
export const MorePillInner = styled.div({ display: 'flex', justifyContent: 'center', alignItems: 'center', width: 'auto', height: '17px' });
export const MorePillLabel = styled.span({
  width: 'auto', height: '17px', whiteSpace: 'nowrap',
  fontFamily: FONT.switzer, fontVariationSettings: '"wght" 380', fontWeight: 380,
  fontSize: '10px', letterSpacing: '0.02em', lineHeight: '170%', color: '#A0A0A0',
});

/* ── WALL OF LOVE ── */
export const Section = styled.section({
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px',
  position: 'relative', width: '340px', maxWidth: 'calc(100% - 58px)', margin: '10px 0 0 32px',
  animation: `${fadeInUp.getName()} 0.5s ease 0.3s both`,
});
export const Article = styled.article({ display: 'flex', justifyContent: 'flex-start', alignItems: 'stretch', width: '100%', maxWidth: '340px', minHeight: '182px', overflow: 'hidden' });
export const Nav = styled.nav({ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '6px', width: '76px', height: '6px' });
export const Dot = styled.span<{ $active?: boolean }>(({ $active }) => ({
  width: $active ? '14px' : '6px',
  height: '6px',
  borderRadius: '3px',
  background: $active ? '#888888' : '#333333',
  transition: 'width 0.3s ease, background 0.3s ease',
}));
