import { LayoutGroup, motion } from "motion/react";
import { useId, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { tv } from "tailwind-variants";
import { IconType } from "react-icons/lib";
import { navbarPageLinks, PageLink, navbarSocialLinks } from "./consts";

export const DesktopNavbar: React.FC = () => {
  const currentPath = usePathname();
  const layoutId = useId();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const activePath = hoveredPath ?? currentPath;

  return (
    <LayoutGroup id={layoutId}>
      <div className="h-11 w-full rounded-full border-2 border-navbar-border bg-navbar-background p-1 text-navbar-foreground shadow-navbar">
        <div
          className="relative isolate flex size-full items-center gap-0.5"
          onPointerLeave={() => setHoveredPath(null)}
        >
          {navbarPageLinks.map((page) => (
            <NavbarItem
              key={page.path}
              page={page}
              isCurrentPage={page.path === currentPath}
              isActive={page.path === activePath}
              onHover={() => setHoveredPath(page.path)}
            />
          ))}
          <div className="mx-1 h-2/3 w-0.5 shrink-0 bg-navbar-border" />
          <div className="flex gap-1">
            {navbarSocialLinks.map((link) => (
              <NavbarSocialLinkItem
                key={link.uniquePath}
                label={link.label}
                icon={link.icon}
                href={link.href}
                isActive={link.uniquePath === activePath}
                onHover={() => setHoveredPath(link.uniquePath)}
              />
            ))}
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
};

const navbarItem = tv({
  slots: {
    page: "flex size-full items-center justify-center gap-1 pr-4 pl-3",
    social: "grid size-8 shrink-0 place-items-center rounded-full",
  },
  variants: {
    isActive: { true: "", false: "" },
  },
  compoundSlots: [
    {
      slots: ["page", "social"],
      className: "relative rounded-full transition-colors duration-200",
    },
    {
      slots: ["page", "social"],
      isActive: true,
      className: "text-navbar-background",
    },
  ],
});

type NavbarItemProps = {
  page: PageLink;
  isCurrentPage: boolean;
  isActive: boolean;
  onHover: () => void;
};

const NavbarItem: React.FC<NavbarItemProps> = ({
  page,
  isCurrentPage,
  isActive,
  onHover,
}) => {
  const Icon = isCurrentPage ? page.activeIcon : page.icon;

  return (
    <Link
      href={page.path}
      aria-current={isCurrentPage ? "page" : undefined}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") {
          onHover();
        }
      }}
      className={navbarItem({ isActive }).page()}
    >
      <NavbarMarker isActive={isActive} />
      <Icon className="size-5" />
      <div>{page.title}</div>
    </Link>
  );
};

type NavbarSocialLinkItemProps = {
  icon: IconType;
  href: string;
  isActive: boolean;
  onHover: () => void;
  label: string;
};

const NavbarSocialLinkItem: React.FC<NavbarSocialLinkItemProps> = ({
  label,
  href,
  icon: Icon,
  onHover,
  isActive,
}) => {
  return (
    <a
      aria-label={label}
      target="_blank"
      href={href}
      className={navbarItem({ isActive }).social()}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") {
          onHover();
        }
      }}
    >
      <NavbarMarker isActive={isActive} />
      <Icon className="size-5" />
    </a>
  );
};

const NavbarMarker: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  if (!isActive) {
    return null;
  }

  return (
    <motion.div
      layoutId="active-marker"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-navbar-foreground"
      style={{ borderRadius: 9999 }}
      transition={{ type: "spring", duration: 0.55 }}
    />
  );
};
