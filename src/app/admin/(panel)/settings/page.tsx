import PageHeader from "@/components/admin/PageHeader";
import SettingsForm from "@/components/admin/SettingsForm";
import { adminRead } from "@/lib/admin/data";
import { getSettings } from "@/lib/db/queries";

export default async function SettingsPage() {
  await adminRead();
  return (
    <>
      <PageHeader title="Settings" />
      <SettingsForm settings={await getSettings()} />
    </>
  );
}
