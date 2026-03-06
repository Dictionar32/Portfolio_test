'use client';

import {
  ToolsSection,
  ToolsHeader,
  SectionTitle,
  ToolsGrid,
  ToolsRow,
  ToolCardLarge,
  ToolCardSmall,
  CardContent,
  CardTitle,
  CardDescription,
  CardImage,
} from './styled-frame';

const YuroAITools = () => {
  return (
    <ToolsSection>
      <ToolsHeader>
        <SectionTitle>Yuro AI Tools</SectionTitle>
      </ToolsHeader>

      <ToolsGrid>
        <ToolsRow>
          <ToolCardLarge>
            <CardContent>
              <CardTitle>Viral Clip</CardTitle>
              <CardDescription>Create popular clips with commentary</CardDescription>
            </CardContent>
            <CardImage
              $src="/images/viral_clip_dashboard_image.png"
              width="170px"
              height="120px"
              left="130px"
            />
          </ToolCardLarge>

          <ToolCardSmall>
            <CardContent>
              <CardTitle>Facts Video</CardTitle>
              <CardDescription>Share global knowledge effortlessly</CardDescription>
            </CardContent>
            <CardImage
              $src="/images/facts_video.png"
              width="170px"
              height="120px"
              left="130px"
            />
          </ToolCardSmall>
        </ToolsRow>

        <ToolsRow>
          <ToolCardSmall>
            <CardContent>
              <CardTitle>Map Video</CardTitle>
              <CardDescription>Create videos from diverse Earth locations</CardDescription>
            </CardContent>
            <CardImage
              $src="/images/map_video.png"
              width="170px"
              height="120px"
              left="130px"
            />
          </ToolCardSmall>

          <ToolCardLarge>
            <CardContent>
              <CardTitle>Space Video</CardTitle>
              <CardDescription>Create videos exploring wonders of space</CardDescription>
            </CardContent>
            <CardImage
              $src="/images/space_video.png"
              width="170px"
              height="120px"
              left="130px"
            />
          </ToolCardLarge>
        </ToolsRow>
      </ToolsGrid>
    </ToolsSection>
  );
};

export default YuroAITools;
