"use client";

import { useState } from "react";
import {
  NavbarBackground,
  Navbar,
  MenuItems,
  MenuItem,
  MenuItemWrap,
  MenuItemHint,
  SocialIcons,
  IconLinkedin,
  IconTwitter,
  IconInstagram,
  IconDribbble,
  IconBehance,
} from "./styled-navbar";

const menuList: { label: string; info: string }[] = [
  { label: "Projects", info: "Showcase work & case studies." },
  { label: "About", info: "Background, process, and expertise." },
  { label: "Pricing", info: "Packages, scope, and timelines." },
  { label: "Templates", info: "Ready-to-use UI templates." },
  { label: "FAQ", info: "Common questions and quick answers." },
];

type HeaderProps = {
  activeMenu: string;
  onMenuSelect: (menu: string) => void;
  onMenuHover?: (menu: string | null) => void;
};

export const Header = ({ activeMenu, onMenuSelect, onMenuHover }: HeaderProps) => {
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);

  return (
    <NavbarBackground>
      <Navbar>
        <MenuItems>
          {menuList.map((item) => (
            <MenuItemWrap
              key={item.label}
              onMouseEnter={() => {
                setHoveredMenu(item.label);
                onMenuHover?.(item.label);
              }}
              onMouseLeave={() => {
                setHoveredMenu((prev) => (prev === item.label ? null : prev));
                onMenuHover?.(null);
              }}
            >
              <MenuItem
                $active={activeMenu === item.label}
                onClick={() => onMenuSelect(item.label)}
              >
                {item.label}
              </MenuItem>
              <MenuItemHint $visible={hoveredMenu === item.label}>{item.info}</MenuItemHint>
            </MenuItemWrap>
          ))}
        </MenuItems>

        <SocialIcons>
          <IconLinkedin $src="/icons/linkedin.png"  href="https://linkedin.com/in/aanragil"  aria-label="LinkedIn"  target="_blank" rel="noopener noreferrer" />
          <IconTwitter  $src="/icons/twitter.png"   href="https://twitter.com/aanragil"      aria-label="Twitter"   target="_blank" rel="noopener noreferrer" />
          <IconInstagram $src="/icons/Vector.png"   href="https://instagram.com/aanragil"    aria-label="Instagram" target="_blank" rel="noopener noreferrer" />
          <IconDribbble $src="/icons/dribbble.png"  href="https://dribbble.com/aanragil"     aria-label="Dribbble"  target="_blank" rel="noopener noreferrer" />
          <IconBehance  $src="/icons/behance.png"   href="https://behance.net/aanragil"      aria-label="Behance"   target="_blank" rel="noopener noreferrer" />
        </SocialIcons>
      </Navbar>
    </NavbarBackground>
  );
};