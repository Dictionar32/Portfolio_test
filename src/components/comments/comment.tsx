'use client';

import { forwardRef } from 'react';
import {
  CardWrapper,
  CardInner,
  CardContent,
  CardQuote,
  CardAuthor,
  AuthorAvatar,
  AuthorInfo,
  AuthorName,
  AuthorRole,
  ScrollContainer,
  CardSnap,
} from '@/components/COMMENTS/styled-comment';

const getScrollStep = (el: HTMLDivElement): number => {
  const firstCard = el.firstElementChild as HTMLElement | null;
  if (!firstCard) return el.clientWidth;

  const styles = window.getComputedStyle(el);
  const gap = parseFloat(styles.columnGap || styles.gap || "0");
  return firstCard.offsetWidth + (Number.isNaN(gap) ? 0 : gap);
};

interface TestimonialProps {
  quote: string;
  fontSize?: number;
  name: string;
  role: string;
  avatar?: string;
}

export const testimonials: TestimonialProps[] = [
  {
    quote: 'Aan has excellent taste in visual design, his works will please your eyes at first sight.',
    fontSize: 20,
    name: 'Feri Ardi',
    role: 'Head of Design Stockbit & Bibit',
    avatar: '/testimonials/feri-ardi.png',
  },
  {
    quote: 'Working with Aan to build the Univus App from scratch has been a great experience. His design sense is incredibly detailed, communicating with him is highly effective.',
    fontSize: 15,
    name: 'Ed Magema',
    role: 'Founder of Univus',
    avatar: '/testimonials/ed-magema.png',
  },
  {
    quote: "Aan designs are next level intuitive, sleek, and perfectly aligned with Web3 innovation. If you're building in AI, Crypto, or tech, he's the go-to for crafting digital masterpieces that stand out. 🔥",
    fontSize: 15,
    name: 'Vito Atmo',
    role: 'Ai Marketer',
    avatar: '/testimonials/vito-atmo.png',
  },
  {
    quote: 'We work together to build a feature to help investors and/or traders to achieve their goals and maximize potential gain in Stockbit, Bibit, and Stockbit Crypto. One would be lucky to work with Aan.',
    fontSize: 15,
    name: 'Abid Bagus',
    role: 'UX Designer (Mandiri Bank)',
    avatar: '/testimonials/abid-bagus.png',
  },
  {
    quote: 'His design boosted my conversion rate by up to 30% just one week after launching the redesign. 100% recommended. Will use his service again for my next product.',
    fontSize: 16,
    name: 'Nayaka Yoga',
    role: 'Ai Assistenku Founder',
    avatar: '/testimonials/nayaka-yoga.png',
  },
  {
    quote: 'His approach not only encourages creative thinking but also ensures that we are making the best possible decisions for the products.',
    fontSize: 16,
    name: 'Aldi Baihaqi',
    role: 'Product Design Lead',
  },
  {
    quote: 'Aan delivered a complete redesign that felt both modern and true to our brand. The attention to micro-interactions and transitions made the product feel premium from day one.',
    fontSize: 16,
    name: 'Zenko G',
    role: 'Regentech Founder',
  },
  {
    quote: 'The quality of work is outstanding — clean systems, well-documented components, and design decisions that actually hold up in engineering handoff. A rare combination.',
    fontSize: 16,
    name: 'Michael Liem',
    role: 'VP Design of Ajaib',
  },
  {
    quote: 'Aan brings both strong visual craft and strategic thinking to the table. He understands the business context behind every design decision, which makes collaboration seamless.',
    fontSize: 16,
    name: 'Tiavita Herdiana',
    role: 'Design Manager of Ajaib',
  },
  {
    quote: 'From wireframe to final polish, every step felt intentional. Aan is the kind of designer who elevates the whole team just by being in the room.',
    fontSize: 16,
    name: 'Adri Muhammad',
    role: 'Founder of SagetLab',
  },
];

const TestimonialCard = ({ quote, fontSize, name, role, avatar }: TestimonialProps) => (
  <CardSnap>
    <CardWrapper>
      <CardInner>
        <CardContent>
          <CardQuote $size={fontSize}>{quote}</CardQuote>
        </CardContent>
        <CardAuthor>
          <AuthorAvatar $src={avatar} />
          <AuthorInfo>
            <AuthorName>{name}</AuthorName>
            <AuthorRole>{role}</AuthorRole>
          </AuthorInfo>
        </CardAuthor>
      </CardInner>
    </CardWrapper>
  </CardSnap>
);

type TestimonialListProps = {
  onScroll?: (index: number) => void;
};

const TestimonialList = forwardRef<HTMLDivElement, TestimonialListProps>(
  ({ onScroll }, ref) => {
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const step = getScrollStep(el);
      const index = Math.round(el.scrollLeft / step);
      onScroll?.(index);
    };

    return (
      <ScrollContainer ref={ref} onScroll={handleScroll}>
        {testimonials.map((item, index) => (
          <TestimonialCard key={index} {...item} />
        ))}
      </ScrollContainer>
    );
  }
);

TestimonialList.displayName = 'TestimonialList';

export default TestimonialList;
