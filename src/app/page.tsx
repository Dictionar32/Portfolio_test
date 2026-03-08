"use client";

import { useState, Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/HEADER/NAVBAR/navbar";
import MobileNavbar from "@/components/HEADER/MOBILE/mobile-navbar";
import Hero from "@/components/HOVER/hover-cta";
import Wireframe from "@/components/LOGO/gambar";
import { BgBlurProvider } from "@/components/bg-blur-provider";
import {
  NavbarPage,
  NavbarShell,
  HeroCol,
  MainCol,
  MainContent,
  MobileShell,
} from "../components/HEADER/NAVBAR/styled-navbar";

const DESKTOP_VIEWS = ["Projects", "About", "Pricing", "Templates", "FAQ"] as const;
type DesktopView = (typeof DESKTOP_VIEWS)[number];
const isDesktopView = (value: string | null): value is DesktopView =>
  !!value && DESKTOP_VIEWS.includes(value as DesktopView);

/* =========================================================
   PORTFOLIO SECTION (existing two-column layout)
========================================================= */
function PortfolioContent() {
  const [hoverMenu, setHoverMenu] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const forcedView = searchParams.get("view");
  const activeMenu: DesktopView = isDesktopView(forcedView) ? forcedView : "Projects";

  const handleMenuSelect = (menu: string) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("view", menu);
    router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
    setHoverMenu(null);
  };

  const currentView: DesktopView = (hoverMenu && isDesktopView(hoverMenu) ? hoverMenu : activeMenu);

  return (
    <BgBlurProvider>
    <NavbarPage>
      <NavbarShell>
        <HeroCol>
          <Hero integrated view={currentView} />
        </HeroCol>

        <MainCol>
          <Header
            activeMenu={activeMenu}
            onMenuSelect={handleMenuSelect}
            onMenuHover={setHoverMenu}
          />
          <MainContent>
            <Wireframe view={currentView} />
          </MainContent>
        </MainCol>
      </NavbarShell>

      <MobileShell>
        <MobileNavbar />
      </MobileShell>
    </NavbarPage>
    </BgBlurProvider>
  );
}

/* =========================================================
   HOME PAGE — Hero first, portfolio below, scroll between
========================================================= */
export default function Home() {
  return (
    <>
      {/* ── Section 1: Hero (full viewport) ── */}

      {/* ── Section 2: Portfolio content ── */}
      <Suspense fallback={null}>
        <PortfolioContent />
      </Suspense>
    </>
  );
}
