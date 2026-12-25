import FestivalForm from "@/components/admin/FestivalForm";
import PageHeader from "@/components/admin/PageHeader";

export default function NewFestivalPage() {
  return (
    <>
      <PageHeader title="Add festival" />
      <FestivalForm />
    </>
  );
}
