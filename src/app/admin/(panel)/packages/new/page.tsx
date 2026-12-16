import PackageForm from "@/components/admin/PackageForm";
import PageHeader from "@/components/admin/PageHeader";

export default function NewPackagePage() {
  return (
    <>
      <PageHeader title="Add package" />
      <PackageForm />
    </>
  );
}
