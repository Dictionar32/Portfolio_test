"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HeroPage from "@/components/HERO/hero";
import { Header } from "@/components/HEADER/NAVBAR/navbar";
import MobileNavbar from "@/components/HEADER/MOBILE/mobile-navbar";
import Hero from "@/components/hover/hover-cta";
import Wireframe from "@/components/logo/gambar";
import { BgBlurProvider } from "@/components/bg-blur-provider";
import {
  NavbarPage,
  NavbarShell,
  HeroCol,
  MainCol,
  MainContent,
  MobileShell,
} from "../components/HEADER/NAVBAR/styled-navbar";

/* =========================================================
   PORTFOLIO SECTION (existing two-column layout)
========================================================= */
function PortfolioContent() {
  const [activeMenu, setActiveMenu] = useState("Projects");
  const [hoverMenu, setHoverMenu] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const forcedView = searchParams.get("view");

  const currentView = forcedView ?? hoverMenu ?? activeMenu;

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
            onMenuSelect={setActiveMenu}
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

      {/* ── Section 2: Portfolio content ── */}
      <Suspense fallback={null}>
        <PortfolioContent />
      </Suspense>
    </>
  );
}