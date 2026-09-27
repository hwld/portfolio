"use client";
import { useMediaQuery } from "@mantine/hooks";
import { DesktopNavbar } from "./desktop-navbar";
import { MobileNavbar } from "./mobile-navbar";
import { AnimatePresence, motion } from "motion/react";
import { SearchSheetTrigger } from "../search/search-sheet";
import { Routes } from "@/routes";
import { MobileTocButton } from "../markdown-viewer/mobile-toc-button";
import { NavbarButtonLink } from "./button";
import { TbSearch } from "react-icons/tb";

export const Navbar: React.FC = () => {
  const isMobile = useMediaQuery("(max-width: 700px)");
  const isMobileTocVisible = useMediaQuery("(max-width: 1200px)") ?? false;

  // 準備中は何も表示しない
  if (isMobile === undefined) {
    return;
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        layoutRoot
        layoutScroll
        className={"fixed bottom-4 left-[50vw] -translate-x-1/2 select-none"}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {isMobile ? (
          <div className="grid grid-cols-[min-content_1fr_min-content] gap-1">
            <MobileTocButton />
            <MobileNavbar />
            <NavbarButtonLink
              icon={TbSearch}
              label="ページ検索ボタン"
              href={Routes.search()}
            />
          </div>
        ) : (
          <div className="grid grid-cols-[min-content_1fr_min-content] gap-2">
            {isMobileTocVisible ? <MobileTocButton /> : null}
            <DesktopNavbar />
            <SearchSheetTrigger />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
