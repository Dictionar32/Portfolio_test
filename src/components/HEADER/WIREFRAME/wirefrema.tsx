'use client';

import {
  Wrapper,
  Header,
  PageTitle,
  HeaderActions,
  UpgradeButton,
  UserPill,
  UserAvatar,
  UserInfo,
  UserName,
  UserEmail,
  Content,
  CardRow,
  Card,
  Glow,
  CardInner,
  MaskGroup,
  ThumbBase,
  ThumbImage,
  CardText,
  CardTitle,
  CardDesc,
} from './styled-frame';

const IMAGES = {
  viralClip:  '/images/viral_clip_dashboard_image.png',
  factsVideo: '/images/facts_video.png',
  splitLeft:  '/images/split_left.jpg',
  splitRight: '/images/split_right.jpg',
  reddit:     '/images/reddit.png',
  mapVideo:   '/images/map_video.png',
  spaceVideo: '/images/space_video.png',
  slushyCup:  '/images/slushy_cup.png',
  userAvatar: '/images/avatar.jpg',
};

/* =========================================================
   CARD CONFIG
========================================================= */

const CARDS = [
  {
    width: "231.07px",
    title: "Viral Clip",
    desc: "Create popular clips with commentary",
    glow: { size: "169.11px", left: "115.54px", top: "26.46px" },
    renderThumb: () => (
      <>
        <ThumbImage $w="100%" />
        <ThumbBase $w="100%" $src={IMAGES.viralClip} />
      </>
    )
  },
  {
    width: "231.07px",
    title: "Facts Video",
    desc: "Share global knowledge effortlessly",
    glow: { size: "169.11px", left: "115.54px", top: "26.46px" },
    renderThumb: () => (
      <>
        <ThumbImage $w="100%" />
        <ThumbBase $w="100%" $src={IMAGES.factsVideo} />
      </>
    )
  },
  {
    width: "231.07px",
    title: "Split Screen",
    desc: "Divide videos in two sections",
    glow: { size: "169.11px", left: "115.54px", top: "26.46px" },
    renderThumb: () => (
      <>
        <ThumbImage $w="100%" />
        <ThumbBase $w="50%" $src={IMAGES.splitLeft} $absolute />
        <ThumbBase $w="50%" $src={IMAGES.splitRight} $absolute $left="50%" />
      </>
    )
  },
  {
    width: "167px",
    title: "Reddit Stories",
    desc: "Convert Reddit posts to videos",
    glow: { size: "225.91px", left: "31.62px", top: "13.55px" },
    renderThumb: () => <ThumbBase $w="100%" $src={IMAGES.reddit} />,
  },
  {
    width: "167px",
    title: "Map Video",
    desc: "Create videos from diverse Earth locations",
    glow: { size: "225.91px", left: "31.62px", top: "13.55px" },
    renderThumb: () => <ThumbBase $w="100%" $src={IMAGES.mapVideo} />,
  },
  {
    width: "167px",
    title: "Space Video",
    desc: "Create videos exploring wonders of space",
    glow: { size: "225.91px", left: "31.62px", top: "13.55px" },
    renderThumb: () => <ThumbBase $w="100%" $src={IMAGES.spaceVideo} />,
  },
  {
    width: "167px",
    title: "Slushy Cup",
    desc: "Gain subscribers at an alarming rate",
    glow: { size: "225.91px", left: "31.62px", top: "13.55px" },
    renderThumb: () => <ThumbBase $w="100%" $src={IMAGES.slushyCup} />,
  }
];

/* =========================================================
   REUSABLE TOOL CARD
========================================================= */

type ToolCardData = (typeof CARDS)[number];

const ToolCard = ({ width, glow, title, desc, renderThumb }: ToolCardData) => {
  void width;

  return (
    <Card>
      <Glow $size={glow.size} $left={glow.left} $top={glow.top} />
      <CardInner $w="100%">
        <MaskGroup $w="100%">
          {renderThumb?.()}
        </MaskGroup>
        <CardText $w="100%">
          <CardTitle>{title}</CardTitle>
          <CardDesc>{desc}</CardDesc>
        </CardText>
      </CardInner>
    </Card>
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const YuroAITools = () => {
  const row1 = CARDS.slice(0, 3);
  const row2 = CARDS.slice(3);

  return (
    <Wrapper>

      {/* ================= HEADER ================= */}
      <Header>
        <PageTitle>Yuro AI Tools</PageTitle>

        <HeaderActions>
          <UpgradeButton>Upgrade</UpgradeButton>

          <UserPill>
            <UserInfo>
              <UserName>Youtube Academy</UserName>
              <UserEmail>ininubiiiii@gmail.com</UserEmail>
            </UserInfo>
            <UserAvatar $src={IMAGES.userAvatar} />
          </UserPill>
        </HeaderActions>
      </Header>

      {/* ================= CONTENT ================= */}
      <Content>

        {/* ROW 1 */}
        <CardRow $columns={row1.length}>
          {row1.map((item, i) => (
            <ToolCard key={i} {...item} />
          ))}
        </CardRow>

        {/* ROW 2 */}
        <CardRow $columns={row2.length}>
          {row2.map((item, i) => (
            <ToolCard key={i} {...item} />
          ))}
        </CardRow>

      </Content>
    </Wrapper>
  );
};

export default YuroAITools;
