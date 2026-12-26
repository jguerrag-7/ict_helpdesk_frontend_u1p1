import Link from "next/link";
import { type ReactNode, Suspense } from "react";
import { signOutAction } from "@/ui/actions/auth-actions";
import { BrandLogo } from "@/ui/components/brand-logo";
import { MenuIcon } from "@/ui/components/menu-icon";
import { SideNav } from "@/ui/components/side-nav";
import { buttonClass } from "@/ui/lib/class-names";
import { runQuery } from "@/ui/lib/error-routing";
import { getCurrentProfile } from "@/ui/session/server-session";

async function AccountArea() {
  const profile = await runQuery(getCurrentProfile);
  return (
    <div className="flex min-h-11 flex-wrap items-center gap-3">
      <div className="flex flex-col text-right max-lg:text-left">
        <span className="font-semibold text-noche">{profile.fullName || profile.displayName}</span>
        <span className="text-xs text-secundario">{profile.roleLabel}</span>
      </div>
      <Link href="/account/password" className={buttonClass("secondary", "compact")}>
        <MenuIcon name="key" size={18} />
        <span>Cambiar contraseña</span>
      </Link>
      <form action={signOutAction}>
        <button type="submit" className={buttonClass("secondary", "compact")}>
          Cerrar sesión
        </button>
      </form>
    </div>
  );
}

async function Navigation() {
  const profile = await runQuery(getCurrentProfile);
  return <SideNav items={profile.menu} />;
}

/** Estructura de las páginas que requieren una sesión iniciada. */
export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-[248px_minmax(0,1fr)] grid-rows-[auto_1fr] max-lg:grid-cols-1 max-lg:grid-rows-[auto_auto_1fr]">
      <header className="col-span-full flex flex-wrap items-center justify-between gap-4 border-b border-borde bg-superficie px-6 py-3 max-sm:px-4">
        <Link href="/dashboard" className="inline-flex rounded-boton py-1.5" aria-label="Ir al inicio">
          <BrandLogo width={200} priority />
        </Link>
        <Suspense fallback={<div className="flex min-h-11 flex-wrap items-center gap-3" aria-hidden="true" />}>
          <AccountArea />
        </Suspense>
      </header>
      <nav className="bg-marino px-4 py-6 max-lg:overflow-x-auto max-lg:px-3 max-lg:py-2" aria-label="Menú principal">
        <Suspense fallback={null}>
          <Navigation />
        </Suspense>
      </nav>
      <main id="main-content" className="mx-auto w-full max-w-400 p-8 max-lg:px-4 max-lg:py-6">
        {children}
      </main>
    </div>
  );
}
