"use client";
import { FONT } from '@/fonts';
import styled from 'styled-components';

type ButtonSizeProps = {
  $fullWidth?: boolean;
};

export const Section = styled.div<ButtonSizeProps>(({ $fullWidth }) => ({
  boxSizing: 'border-box',
  position: 'relative',
  width: $fullWidth ? '342px' : '151px',
  height: $fullWidth ? '44px' : '40px',
}));

export const Button = styled.button<{ $status?: boolean; $fullWidth?: boolean }>(
  ({ $status, $fullWidth }) => ({
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '8px 12px 8px 8px',
  gap: '8px',
  position: 'absolute',
  width: $fullWidth ? '342px' : '151px',
  height: $fullWidth ? '44px' : '40px',
  left: '0px',
  top: '0px',
  background: $status
    ? `linear-gradient(113.77deg, rgba(117,117,117,0.2) 11.21%, rgba(255,255,255,0.2) 36.1%, rgba(117,117,117,0.2) 63.51%), url('/bg-blur.webp'), linear-gradient(0deg, rgba(255,255,255,0.9), rgba(255,255,255,0.9)), linear-gradient(90deg, rgba(240,240,240,0.2) 0%, rgba(255,255,255,0.2) 100%)`
    : `linear-gradient(113.77deg, rgba(117,117,117,0.2) 11.21%, rgba(255,255,255,0.2) 36.1%, rgba(117,117,117,0.2) 63.51%), url('/bg-blur.webp'), linear-gradient(0deg, rgba(0,171,238,0.9), rgba(0,171,238,0.9)), linear-gradient(90deg, rgba(240,240,240,0.2) 0%, rgba(255,255,255,0.2) 100%)`,
  backgroundBlendMode: 'normal, color-burn, normal, normal',
  border: 'none',
  borderBottom: '1px dashed #c9c9c9',
  boxShadow: '0px 7px 14px rgba(0,0,0,0.55)',
  borderRadius: '100px',
  transition: 'top 0.2s ease, background 0.2s ease',
  cursor: 'pointer',
}));

export const AvatarWrapper = styled.div({
  position: 'relative',
  width: '22px',
  height: '22px',
  borderRadius: '50%',
  overflow: 'hidden',
  flex: 'none',
  order: 0,
  flexGrow: 0,
});

export const AvatarCircle = styled.div({
  position: 'absolute',
  width: '22px',
  height: '22px',
  left: 0,
  top: 0,
  background: '#c4c4c4',
});

export const AvatarImg = styled.div({
  position: 'absolute',
  width: '22.79px',
  height: '23.83px',
  left: 0,
  top: 0,
  background: "url('/IMG_6721.png') center/cover no-repeat",
});

export const AvatarOverlay = styled.div({
  position: 'absolute',
  width: '24.75px',
  height: '28.88px',
  left: 0,
  top: 0,
  background: "url('/ARJ_2024.png') center/cover no-repeat",
});

export const Row = styled.div<ButtonSizeProps>(({ $fullWidth }) => ({
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  padding: '0px',
  gap: '4px',
  width: $fullWidth ? '111px' : '101px',
  height: $fullWidth ? '24px' : '20px',
  flex: 'none',
  order: 1,
  flexGrow: 0,
}));

export const Label = styled.span<{ $status?: boolean; $fullWidth?: boolean }>(
  ({ $status, $fullWidth }) => ({
  width: $fullWidth ? '89px' : '79px',
  height: $fullWidth ? '24px' : '20px',
  fontFamily: FONT.switzer,
  fontVariationSettings: '"wght" 440',
  fontWeight: 440,
  fontSize: $fullWidth ? '13.5px' : '12px',
  letterSpacing: '0.005em',
  lineHeight: '170%',
  display: 'flex',
  alignItems: 'center',
  color: $status ? '#222222' : '#ffffff',
  flex: 'none',
  order: 0,
  flexGrow: 0,
  margin: 0,
  transition: 'color 0.2s ease',
}));

export const IconMailbox = styled.div<{ $status?: boolean }>(({ $status }) => ({
  width: '18px',
  height: '18px',
  flex: 'none',
  order: 1,
  flexGrow: 0,
  backgroundImage: $status ? "url('/mailbox-black.png')" : "url('/mailbox-white.png')",
  backgroundSize: 'contain',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'center',
}));
