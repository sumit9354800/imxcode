import type { Metadata } from "next";
import AdminChrome from "@/components/admin/AdminChrome";
import { ImageManifestProvider } from "@/components/images/ImageManifestProvider";
import { requireAdmin } from "@/lib/auth";
import { getSiteImages } from "@/lib/db/queries";
import { getNewEnquiryCount } from "@/lib/admin/data";

export const metadata: Metadata = {
  title: { absolute: "IMX Admin" },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [newEnquiries, overrides] = await Promise.all([getNewEnquiryCount(), getSiteImages()]);

  return (
    <ImageManifestProvider overrides={overrides}>
      <div className="min-h-dvh bg-surface text-ink">
        <AdminChrome newEnquiries={newEnquiries} />
        <main className="app-content app-footer lg:pl-56">
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-10 lg:py-10">{children}</div>
        </main>
      </div>
    </ImageManifestProvider>
  );
}
