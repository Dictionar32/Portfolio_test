'use client';

import { useEffect, useRef, useState } from 'react';
import ProjectButton from '../CTA/cta';
import TestimonialList, { testimonials } from '../COMMENTS/comment';
import { SITE_CONFIG } from '@/site-config';
import {
  Container,
  SidebarPanel,
  Logo,
  Divider,
  DividerLineLeft,
  DividerLineRight,
  NavBorderBottom,
  Badge,
  BadgeDot,
  BadgeText,
  TopTime,
  HeroWrapper,
  HeadlineBlock,
  HeadlineText,
  HeadlineEmphasis,
  CTABlock,
  StoryBlock,
  StoryParagraph,
  PricingBlock,
  PricingTitle,
  PricingList,
  PricingItem,
  PricingLink,
  PricingCTAWrap,
  TagsColumn,
  TagRow,
  Tag,
  TagLabel,
  LogosSection,
  LogoRow,
  MorePill,
  MorePillInner,
  MorePillLabel,
  LogoBase,
  BottomDoubleLine,
  BottomLine,
  RightBorder,
  RightBorderLineLeft,
  RightBorderLineRight,
  Label,
  TestimonialsWrap,
  Section,
  Article,
  Nav,
  Dot,
} from "@/components/HOVER/styled-hover";

/* ===============================
   DATA
================================ */

const TAG_ROWS = [
  ['Mobile App Design', 'UI/UX Design', 'Brand Identity'],
  ['Framer Development', 'Icon Design', 'Product Design'],
];

const LOGO_ROWS = [
  [
    { src: '/logos/bibit.png', width: '47.72px', height: '10.24px' },
    { src: '/logos/stockbit.png', width: '44px', height: '22px' },
    { src: '/logos/univus.png', width: '59.59px', height: '16px' },
    { src: '/logos/regentech.png', width: '67.16px', height: '16px' },
    { src: '/logos/ichef.png', width: '48.13px', height: '15.38px' },
  ],
  [
    { src: '/logos/suites.png', width: '56px', height: '24px' },
    { src: '/logos/kanu.png', width: '22px', height: '14px' },
    { src: '/logos/yuro.png', width: '37.37px', height: '10px' },
    { src: '/logos/kanu-group.png', width: '38.87px', height: '10px' },
    { src: '/logos/validaze.png', width: '60px', height: '15px' },
  ],
];

/* ===============================
   COMPONENT
================================ */

type HeroProps = {
  integrated?: boolean;
  view?: string;
};

const formatTime = (d: Date) => {
  const hh = d.getHours().toString().padStart(2, "0");
  const mm = d.getMinutes().toString().padStart(2, "0");
  const period = d.getHours() >= 12 ? "PM" : "AM";
  return `${hh}:${mm} ${period}`;
};

const getScrollStep = (el: HTMLDivElement): number => {
  const firstCard = el.firstElementChild as HTMLElement | null;
  if (!firstCard) return el.clientWidth;

  const styles = window.getComputedStyle(el);
  const gap = parseFloat(styles.columnGap || styles.gap || "0");
  return firstCard.offsetWidth + (Number.isNaN(gap) ? 0 : gap);
};

const Hero = ({ integrated = false, view = "Projects" }: HeroProps) => {
  const [clock, setClock] = useState(() => formatTime(new Date()));
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => setClock(formatTime(new Date())), 60_000);
    return () => clearInterval(id);
  }, []);

  const scrollToTestimonial = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = getScrollStep(el);
    el.scrollTo({ left: step * index, behavior: 'smooth' });
    setActiveTestimonial(index);
  };

  return (
    <Container>
      {/* ================= NAVBAR ================= */}
      <Logo>ARJ</Logo>

      <Divider>
        <DividerLineLeft />
        <DividerLineRight />
      </Divider>

      {SITE_CONFIG.showAvailabilityBadge && (
        <Badge>
          <BadgeDot />
          <BadgeText>{SITE_CONFIG.availabilityBadge}</BadgeText>
        </Badge>
      )}
      <TopTime>{clock}</TopTime>

      <NavBorderBottom />
      <SidebarPanel $fullWidth={integrated} />

      {/* ================= FRAME BORDERS ================= */}
      <RightBorder $integrated={integrated}>
        <RightBorderLineLeft />
        {!integrated && <RightBorderLineRight />}
      </RightBorder>

      {/* ================= HERO CONTENT ================= */}
      <HeroWrapper key={view} $view={view}>
        {view === "About" ? (
          <StoryBlock>
            <StoryParagraph>
              I began my design journey in 2017 as a freelance graphic and icon designer, and I
              now work as a Senior Product Designer at a unicorn fintech startup.
              <br />
              <br />
              I work mostly across finance, crypto, stocks, and web3 products. For me, design is
              not just about looking good, it is about creating meaningful impact for users.
            </StoryParagraph>
            <ProjectButton />
          </StoryBlock>
        ) : view === "Pricing" ? (
          <PricingBlock>
            <PricingTitle>Simple pricing for you.</PricingTitle>
            <PricingList>
              <PricingItem>$1,000 for landing page</PricingItem>
              <PricingItem>$2,000 for up to 7 pages</PricingItem>
              <PricingItem>Starting at $4,000 for end-to-end app design</PricingItem>
            </PricingList>
            <PricingCTAWrap>
              <ProjectButton />
            </PricingCTAWrap>
            <PricingLink href="#">or say hi to me</PricingLink>
          </PricingBlock>
        ) : (
          <>
            <HeadlineBlock>
              <HeadlineText>
                Mobile + Website
                <br />
                Designer for <HeadlineEmphasis>AI,</HeadlineEmphasis>
                <br />
                <HeadlineEmphasis>Stocks, Crypto and</HeadlineEmphasis>
                <br />
                <HeadlineEmphasis>Web3 Products.</HeadlineEmphasis>
              </HeadlineText>

              <CTABlock>
                <ProjectButton />

                <TagsColumn>
                  {TAG_ROWS.map((row, ri) => (
                    <TagRow key={ri}>
                      {row.map((tag) => (
                        <Tag key={tag}>
                          <TagLabel>{tag}</TagLabel>
                        </Tag>
                      ))}
                    </TagRow>
                  ))}
                </TagsColumn>
              </CTABlock>
            </HeadlineBlock>

            {/* ================= LOGOS ================= */}
            <LogosSection>
              {LOGO_ROWS.map((row, ri) => (
                <LogoRow key={ri}>
                  {row.map((logo, index) => (
                    <LogoBase
                      key={index}
                      $src={logo.src}
                      $width={logo.width}
                      $height={logo.height}
                    />
                  ))}

                  {ri === 1 && (
                    <MorePill
                      as="a"
                      href="/?view=Projects"
                      aria-label="View all clients"
                      style={{ textDecoration: 'none' }}
                    >
                      <MorePillInner>
                        <MorePillLabel>20+ more</MorePillLabel>
                      </MorePillInner>
                    </MorePill>
                  )}
                </LogoRow>
              ))}
            </LogosSection>
          </>
        )}
      </HeroWrapper>

      <BottomDoubleLine $fullWidth={integrated}>
        <BottomLine />
        <BottomLine />
      </BottomDoubleLine>

      {/* ================= WALL OF LOVE ================= */}
      <TestimonialsWrap>
        <Label>Wall of love from people <span aria-hidden>{"\u2764\uFE0F"}</span></Label>

        <Section>
          <Article>
            <TestimonialList
              ref={scrollRef}
              onScroll={setActiveTestimonial}
            />
          </Article>

          <Nav aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <Dot
                key={i}
                $active={activeTestimonial === i}
                onClick={() => scrollToTestimonial(i)}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </Nav>
        </Section>
      </TestimonialsWrap>
    </Container>
  );
};

export default Hero;
