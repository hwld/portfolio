"use client";
import { DesktopNavbar } from "./desktop-navbar";
import { MobileNavbar } from "./mobile-navbar";
import { motion } from "motion/react";
import { SearchSheetTrigger } from "../search/search-sheet";
import { Routes } from "@/routes";
import { MobileTocButton } from "../markdown-viewer/mobile-toc-button";
import { NavbarButtonLink } from "./button";
import { TbSearch } from "react-icons/tb";
import { useEffect, useState } from "react";

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(width > 700px)");
    const desktopToc = window.matchMedia("(width > 1200px)");

    const closeHiddenSheets = () => {
      if (desktop.matches) {
        setIsMobileMenuOpen(false);
      } else {
        setIsSearchOpen(false);
      }
      if (desktopToc.matches) {
        setIsTocOpen(false);
      }
    };

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "k" && event.metaKey && desktop.matches) {
        event.preventDefault();
        setIsSearchOpen((isOpen) => !isOpen);
      }
    };

    desktop.addEventListener("change", closeHiddenSheets);
    desktopToc.addEventListener("change", closeHiddenSheets);
    document.addEventListener("keydown", handleKeydown);
    return () => {
      desktop.removeEventListener("change", closeHiddenSheets);
      desktopToc.removeEventListener("change", closeHiddenSheets);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, []);

  return (
    <motion.nav
      aria-label="メインメニュー"
      layoutRoot
      layoutScroll
      className="fixed bottom-4 left-[50vw] flex -translate-x-1/2 gap-1 select-none [@media(width>700px)]:gap-2"
    >
      <div className="[@media(width>1200px)]:hidden">
        <MobileTocButton open={isTocOpen} onOpenChange={setIsTocOpen} />
      </div>
      <div className="flex gap-1 [@media(width>700px)]:hidden">
        <MobileNavbar
          open={isMobileMenuOpen}
          onOpenChange={setIsMobileMenuOpen}
        />
        <NavbarButtonLink
          icon={TbSearch}
          label="ページ検索ボタン"
          href={Routes.search()}
        />
      </div>
      <div className="hidden gap-2 [@media(width>700px)]:flex">
        <DesktopNavbar />
        <SearchSheetTrigger
          open={isSearchOpen}
          onOpenChange={setIsSearchOpen}
        />
      </div>
    </motion.nav>
  );
};
