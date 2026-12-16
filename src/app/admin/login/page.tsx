import type { Metadata } from "next";
import { ImageManifestProvider } from "@/components/images/ImageManifestProvider";
import { getSiteImages } from "@/lib/db/queries";
import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/app/Logo";
import SmartImage from "@/components/images/SmartImage";

export const metadata: Metadata = {
  title: { absolute: "Sign in, IMX Admin" },
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const overrides = await getSiteImages();

  return (
    <ImageManifestProvider overrides={overrides}>
    <main className="grid min-h-dvh bg-bg text-ink lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-10 pt-[calc(2.5rem+env(safe-area-inset-top))]">
        <div className="mx-auto w-full max-w-sm">
          <Logo className="-ml-3 h-16 w-auto" priority />
          <h1 className="mt-6 text-4xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-1.5 text-base text-muted">Manage projects, orders and enquiries.</p>
          <LoginForm />
        </div>
      </div>
      <div className="relative m-3 hidden lg:block">
        <SmartImage slot="adminLogin" fill priority alt="" sizes="50vw" className="rounded-[28px]" />
      </div>
    </main>
    </ImageManifestProvider>
  );
}
