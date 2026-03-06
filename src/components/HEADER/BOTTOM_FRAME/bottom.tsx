"use client";
import React from "react";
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
  CardImageBg,
  CardImage,
} from "./styled-frame";

const AIToolsSection = () => {
  return (
    <ToolsSection>

      {/* HEADER */}
      <ToolsHeader>
        <SectionTitle>AI Tools</SectionTitle>
      </ToolsHeader>

      <ToolsGrid>

        {/* ROW 1 */}
        <ToolsRow>

          {/* Caption Generator */}
          <ToolCardLarge>
            <CardContent width="133.61px" height="77.45px">
              <CardTitle>Caption Generator</CardTitle>
              <CardDescription>
                Create a variety of captions instantly
              </CardDescription>
            </CardContent>

            <CardImageBg
              width="234.94px"
              height="121.34px"
              left="169.75px"
            />

            <CardImage
              $src="/images/caption-generator.png"
              width="257.53px"
              height="150.39px"
              left="163.3px"
              top="-10.33px"
            />
          </ToolCardLarge>

          {/* Youtube Downloader */}
          <ToolCardSmall>
            <CardContent width="99.4px" height="85.84px">
              <CardTitle width="99.4px">
                Youtube Downloader
              </CardTitle>
              <CardDescription
                width="105.21px"
                height="47.1px"
              >
                Download Youtube video or audio with link
              </CardDescription>
            </CardContent>

            <CardImage
              $src="/images/youtube-downloader.png"
              width="174.27px"
              height="121.34px"
              left="125.86px"
            />
          </ToolCardSmall>

        </ToolsRow>

        {/* ROW 2 */}
        <ToolsRow>

          {/* Tiktok Downloader */}
          <ToolCardSmall>
            <CardContent width="99.4px" height="85.84px">
              <CardTitle width="99.4px">
                Tiktok Downloader
              </CardTitle>
              <CardDescription
                width="105.21px"
                height="47.1px"
              >
                Download Tiktok video or audio with link
              </CardDescription>
            </CardContent>

            <CardImage
              $src="/images/dark%20mode.png"
              width="174.27px"
              height="121.34px"
              left="125.86px"
            />
          </ToolCardSmall>

          {/* Instagram Downloader */}
          <ToolCardLarge>
            <CardContent width="99.4px" height="85.84px">
              <CardTitle width="99.4px">
                Instagram Downloader
              </CardTitle>
              <CardDescription
                width="105.21px"
                height="47.1px"
              >
                Download Instagram video or audio with link
              </CardDescription>
            </CardContent>

            <CardImageBg
              width="24.94px"
              height="121.34px"
              left="169.75px"
            />

            <CardImage
              $src="/images/Wireframe%20-%206.png"
              width="174.27px"
              height="121.34px"
              left="125.86px"
              top="1.33px"
            />
          </ToolCardLarge>

        </ToolsRow>

      </ToolsGrid>

    </ToolsSection>
  );
};

export default AIToolsSection;
