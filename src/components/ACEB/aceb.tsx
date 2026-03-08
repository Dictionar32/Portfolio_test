"use client";
import Image from "next/image";

import {
  InnerContainer,
  Hero,
  HeroFade,
  TextureGrid,
  Pattern,
  Pixels,
  TextureTileGroup,
  TextureTile,
  GlowOrb,
  GlowBeam,
  GlowBeamWhite,
  GlowGroup91,
  GlowE1, GlowE2, GlowE3, GlowE4,
  GlowE5, GlowE6, GlowE7, GlowE9,
  GlowE11, GlowE12,
  DecoArrowLeft,
  DecoArrowRight,
  Navbar,
  NavLogo,
  NavLogoMark,
  NavLogoText,
  NavLinks,
  NavRight,
  NavRegion,
  NavCartBtn,
  HeroContent,
  SocialProof,
  Avatars,
  Avatar,
  SocialProofText,
  HeadingWrapper,
  HeroHeading,
  CryptoWord,
  HeroDesc,
  SearchContainer,
  SearchBar,
  SearchInput,
  SearchBtn,
  FilterTags,
  Tag,
  CardsSection,
  GiftCardLeft,
  GiftCardCenter,
  GiftCardRight,
  CardHeader,
  CardIcon,
  CardTitle,
  CardSubtitle,
  CardImages,
  CardImg,
  LogoBar,
  LogoItem,
  LogoItemText,
  LogoItemTextGradient,
  LogoDataBites,
  LogoMarketSavy,
  LogoEpicDev,
  LogoLogotype,
  ASSETS,
} from './styles';

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Home',           href: '/?view=Projects' },
  { label: 'All Gift Cards', href: '/?view=Templates' },
  { label: 'About Us',       href: '/?view=About' },
  { label: 'Contact',        href: 'mailto:ininubiiiii@gmail.com' },
  { label: 'FAQ',            href: '/?view=FAQ' },
];

const FILTER_TAGS = [
  'Top Picks',
  'Top Rated',
  'Gaming',
  'Skincare',
  'Uber Eats',
  'Entertainment',
];

const CARDS = [
  {
    id: 'left',
    Component: GiftCardLeft,
    bg: '#50AF95',
    icon: ASSETS.iconGift,
    title: 'DIY craft kit',
    subtitle: 'Handpicked Treasures for Every Occasion',
  },
  {
    id: 'center',
    Component: GiftCardCenter,
    bg: '#F7931A',
    icon: ASSETS.iconCamera,
    title: 'Instant Camera',
    subtitle: 'Because She Deserves a Little Sparkle',
  },
  {
    id: 'right',
    Component: GiftCardRight,
    bg: '#627EEA',
    icon: ASSETS.iconArchive,
    title: 'Premium Skincare',
    subtitle: 'Celebrate Her with the Perfect Present',
  },
];

const LOGOS = [
  { id: 'databites',  Mark: LogoDataBites,  Text: LogoItemText,         label: 'dataBites.'  },
  { id: 'marketsavy', Mark: LogoMarketSavy, Text: LogoItemText,         label: 'MarketSavy'  },
  { id: 'epicdev',    Mark: LogoEpicDev,    Text: LogoItemText,         label: 'EpicDev'     },
  { id: 'logotype',   Mark: LogoLogotype,   Text: LogoItemTextGradient, label: 'Logotype'    },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ACEBDesktop() {
  return (
      <InnerContainer>
        <Hero>

          {/* Background texture */}
          <TextureGrid />

          {/* Figma Pattern — 16 texture tiles */}
          <Pattern>
            <Pixels>
              <TextureTileGroup>
                {/* Row 1 - normal */}
                <TextureTile $left="-1.35%" $right="75.69%" $top="-1.28%"  $bottom="75.62%" />
                <TextureTile $left="24.31%" $right="50.03%" $top="-1.28%"  $bottom="75.62%" />
                <TextureTile $left="49.97%" $right="24.37%" $top="-1.28%"  $bottom="75.62%" />
                <TextureTile $left="75.63%" $right="-1.29%" $top="-1.28%"  $bottom="75.62%" />
                {/* Row 2 - mirrored */}
                <TextureTile $left="-1.35%" $right="75.69%" $top="24.38%"  $bottom="49.96%" $mirror />
                <TextureTile $left="24.31%" $right="50.03%" $top="24.38%"  $bottom="49.96%" $mirror />
                <TextureTile $left="49.97%" $right="24.37%" $top="24.38%"  $bottom="49.96%" $mirror />
                <TextureTile $left="75.63%" $right="-1.29%" $top="24.38%"  $bottom="49.96%" $mirror />
                {/* Row 3 - normal */}
                <TextureTile $left="-1.35%" $right="75.69%" $top="50.03%"  $bottom="24.31%" />
                <TextureTile $left="24.31%" $right="50.03%" $top="50.03%"  $bottom="24.31%" />
                <TextureTile $left="49.97%" $right="24.37%" $top="50.03%"  $bottom="24.31%" />
                <TextureTile $left="75.63%" $right="-1.29%" $top="50.03%"  $bottom="24.31%" />
                {/* Row 4 - mirrored */}
                <TextureTile $left="-1.35%" $right="75.69%" $top="75.69%"  $bottom="-1.35%" $mirror />
                <TextureTile $left="24.31%" $right="50.03%" $top="75.69%"  $bottom="-1.35%" $mirror />
                <TextureTile $left="49.97%" $right="24.37%" $top="75.69%"  $bottom="-1.35%" $mirror />
                <TextureTile $left="75.63%" $right="-1.29%" $top="75.69%"  $bottom="-1.35%" $mirror />
              </TextureTileGroup>
            </Pixels>
          </Pattern>

          {/* Ambient glow effects */}
          <GlowOrb />
          <GlowBeam />
          <GlowBeamWhite />

          {/* Group 91 — bottom glow ellipses */}
          <GlowGroup91>
            <GlowE11 /><GlowE6 /><GlowE2 /><GlowE1 />
            <GlowE7 /><GlowE9 /><GlowE4 /><GlowE12 />
            <GlowE5 /><GlowE3 />
          </GlowGroup91>

          {/* Decorative pill arrows */}
          <DecoArrowLeft />
          <DecoArrowRight $delay="0.4s" />

          {/* ── Navbar ── */}
          <Navbar>

            <NavLogo>
              <NavLogoMark>
                <Image src={ASSETS.iconLogo} alt="ACEB" width={20} height={27} />
              </NavLogoMark>
              <NavLogoText>ACEB</NavLogoText>
            </NavLogo>

            <NavLinks>
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </NavLinks>

            <NavRight>
              <NavRegion>
                <Image src={ASSETS.iconFlagIndonesia} alt="ID" width={16} height={16} />
                <Image src={ASSETS.iconChevronDown} alt="" width={16} height={16} />
              </NavRegion>
              <NavCartBtn>
                <Image src={ASSETS.iconShoppingCart} alt="cart" width={16} height={16} />
              </NavCartBtn>
            </NavRight>

          </Navbar>

          {/* ── Hero content ── */}
          <HeroContent>

            <SocialProof>
              <Avatars>
                <Avatar><Image src={ASSETS.avatar1} alt="user 1" width={22} height={22} /></Avatar>
                <Avatar><Image src={ASSETS.avatar2} alt="user 2" width={22} height={22} /></Avatar>
                <Avatar><Image src={ASSETS.avatar3} alt="user 3" width={22} height={22} /></Avatar>
              </Avatars>
              <SocialProofText>Join 2,000+ happy users</SocialProofText>
            </SocialProof>

            <HeadingWrapper>
              <HeroHeading>
                Buy Digital Gift Cards Instantly with{' '}
                <CryptoWord>Crypto</CryptoWord>
              </HeroHeading>
            </HeadingWrapper>

            <HeroDesc>
              ACEB lets you buy digital gift cards with Bitcoin, Ethereum,
              Solana, and more — instantly. Shop global brands like Amazon,
              Netflix, Steam, Airbnb, and Uber Eats with fast, secure email
              delivery. No account needed.
            </HeroDesc>

            <SearchContainer>
              <SearchBar>
                <SearchInput placeholder="Search Gift Cards" />
                <SearchBtn>
                  <Image src={ASSETS.iconSearch} alt="search" width={16} height={16} />
                </SearchBtn>
              </SearchBar>
              <FilterTags>
                {FILTER_TAGS.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </FilterTags>
            </SearchContainer>

          </HeroContent>

          {/* ── Gift cards ── */}
          <CardsSection>
            {CARDS.map(({ id, Component, bg, icon, title, subtitle }) => (
              <Component key={id}>
                <CardHeader>
                  <CardIcon $bg={bg}>
                    <Image src={icon} alt={title} width={14} height={14} />
                  </CardIcon>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardSubtitle>{subtitle}</CardSubtitle>
                <CardImages>
                  <CardImg />
                  <CardImg />
                  <CardImg />
                </CardImages>
              </Component>
            ))}
          </CardsSection>

          {/* Bottom fade */}
          <HeroFade />

          {/* ── Logo bar ── */}
          <LogoBar>
            {LOGOS.map(({ id, Mark, Text, label }) => (
              <LogoItem key={id}>
                <Mark />
                <Text>{label}</Text>
              </LogoItem>
            ))}
          </LogoBar>

        </Hero>
      </InnerContainer>
  );
}
