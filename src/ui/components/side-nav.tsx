"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuEntry } from "@/modules/auth/domain/profile";
import { MenuIcon } from "@/ui/components/menu-icon";

/** Menú principal con la opción actual resaltada. */
export function SideNav({ items }: { items: MenuEntry[] }) {
  const pathname = usePathname();
  return (
    <ul className="sticky top-6 flex flex-col gap-1.5 max-lg:static max-lg:flex-row">
      {items.map((item) => {
        const current = pathname === item.path || pathname.startsWith(`${item.path}/`);
        return (
          <li key={`${item.key}-${item.path}`}>
            <Link
              href={item.path}
              className="flex min-h-11 items-center gap-3 rounded-full px-4 py-2.5 font-medium text-white hover:bg-white/10 focus-visible:outline-white aria-[current=page]:bg-azul-ti aria-[current=page]:font-semibold max-lg:whitespace-nowrap"
              aria-current={current ? "page" : undefined}
              title={item.description}
            >
              <MenuIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
