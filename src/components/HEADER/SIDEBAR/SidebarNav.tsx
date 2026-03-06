'use client'

import { useState } from 'react'
import {
  Sidebar,
  SidebarLogo,
  SidebarLogoText,
  SectionGroup,
  CreditsMenuItem,
  WalletDecor,
  CreditsPillRow,
  TopUpButton,
  RenewPill,
  MenuItem,
  MenuIcon,
  MenuLabel,
  ChevronIcon,
  SectionLabel,
  ConnectorLine,
  SubMenuGroup,
  SidebarBottom,
  SidebarMiddle,
  SidebarTop,
} from './styled-sidebar'

/* ───────────────── DATA ───────────────── */

const VIDEO_TOOLS = [
  { label: 'Viral Clip', icon: '/icons/viral-clip.png' },
  { label: 'Facts Video', icon: '/icons/facts-video.png' },
  { label: 'Split Screen', icon: '/icons/split-screen.png' },
  { label: 'Reddit Stories', icon: '/icons/reddit.png' },
  { label: 'Map Video', icon: '/icons/map-video.png' },
  { label: 'Space Video', icon: '/icons/space-video.png' },
  { label: 'Slushy Cup', icon: '/icons/slushy-cup.png' },
]

const AI_TOOLS = [
  'Caption Generator',
  'Youtube Downloader',
  'Tiktok Downloader',
  'Instagram Downloader',
]

const EXTRA_TOOLS = [
  { label: 'My Projects', icon: '/icons/my-projects.png' },
  { label: 'Affiliate', icon: '/icons/affiliate.png' },
  { label: 'Pricing', icon: '/icons/pricing.png' },
]

/* ───────────────── COMPONENT ───────────────── */

const SidebarNav = () => {
  const [activeMenu, setActiveMenu] = useState<string>('Viral Clip')
  const [aiToolsOpen, setAiToolsOpen] = useState(true)

return (
  <Sidebar>

    {/* TOP */}
    <SidebarTop>
      <SidebarLogo>
        <SidebarLogoText>Yuro.</SidebarLogoText>
      </SidebarLogo>

      <SectionGroup>
        <MenuItem
          $active={activeMenu === 'Home'}
          onClick={() => setActiveMenu('Home')}
        >
          <MenuIcon src="/icons/home.png" alt="Home" />
          <MenuLabel>Home</MenuLabel>
        </MenuItem>

        <SectionGroup>
          <CreditsMenuItem>
            <MenuIcon src="/icons/credits.png" alt="Credits" />
            <MenuLabel>Credits</MenuLabel>
            <WalletDecor />
          </CreditsMenuItem>

          <CreditsPillRow>
            <TopUpButton>Top up</TopUpButton>
            <RenewPill>Renew date: 30/03/2025</RenewPill>
          </CreditsPillRow>
        </SectionGroup>
      </SectionGroup>
    </SidebarTop>


    {/* MIDDLE (SCROLL AREA) */}
    <SidebarMiddle>

      {VIDEO_TOOLS.map((item) => (
        <MenuItem
          key={item.label}
          $active={activeMenu === item.label}
          onClick={() => setActiveMenu(item.label)}
        >
          <MenuIcon src={item.icon} alt={item.label} />
          <MenuLabel>{item.label}</MenuLabel>
        </MenuItem>
      ))}

      {/* AI Tools */}
      <MenuItem
        $justify="flex-start"
        onClick={() => setAiToolsOpen(prev => !prev)}
      >
        <MenuIcon src="/icons/ai-tools.png" alt="AI Tools" />
        <MenuLabel>AI Tools</MenuLabel>
        <ChevronIcon
          src="/icons/chevron.png"
          alt="chevron"
          $rotate={aiToolsOpen}
        />
      </MenuItem>

      {aiToolsOpen && (
        <SubMenuGroup>
          <ConnectorLine />
          {AI_TOOLS.map((label) => (
            <MenuItem
              key={label}
              $height="28px"
              $justify="flex-start"
              $active={activeMenu === label}
              onClick={() => setActiveMenu(label)}
            >
              <MenuLabel>{label}</MenuLabel>
            </MenuItem>
          ))}
        </SubMenuGroup>
      )}

      {EXTRA_TOOLS.map((item) => (
        <MenuItem
          key={item.label}
          $active={activeMenu === item.label}
          onClick={() => setActiveMenu(item.label)}
        >
          <MenuIcon src={item.icon} alt={item.label} />
          <MenuLabel>{item.label}</MenuLabel>
        </MenuItem>
      ))}

    </SidebarMiddle>


    {/* BOTTOM (GENERAL ALWAYS STICK) */}
    <SidebarBottom>
      <SectionLabel>General</SectionLabel>

      <MenuItem>
        <MenuIcon src="/icons/settings.png" alt="Settings" />
        <MenuLabel $large>Settings</MenuLabel>
      </MenuItem>

      <MenuItem>
        <MenuIcon src="/icons/logout.png" alt="Logout" />
        <MenuLabel $large>Logout</MenuLabel>
      </MenuItem>
    </SidebarBottom>

  </Sidebar>
  )
}

export default SidebarNav