"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const CustomCursor = dynamic(() => import("@/components/ui/custom-cursor"), {
  ssr: false,
  loading: () => null,
});

export default function CursorLayer() {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/music") return null;
  return <CustomCursor />;
}
