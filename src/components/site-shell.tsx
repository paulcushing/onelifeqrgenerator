"use client";

import { useState } from "react";
import { Header } from "./header";
import { MobileMenu } from "./mobile-menu";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuToggle() {
    setIsMenuOpen((prev) => !prev);
  }

  function handleMenuClose() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <Header onMenuToggle={handleMenuToggle} />
      <MobileMenu isOpen={isMenuOpen} onClose={handleMenuClose} />
      <div className="pt-16">{children}</div>
    </>
  );
}
