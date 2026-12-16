"use client";

import { useActionState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import ImageField from "@/components/admin/ImageField";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { deleteProject, saveProject } from "@/lib/admin/actions";
import type { projects } from "@/lib/db/schema";

type Project = typeof projects.$inferSelect;

export default function ProjectForm({ project, categories }: { project?: Project; categories: { id: number; name: string }[] }) {
  const [state, action, pending] = useActionState(saveProject.bind(null, project?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Pictures">
        <ImageField name="images" initial={project?.images ?? []} {...bad("images")} />
      </Section>

      <Section title="About the project">
        <Field label="Name" htmlFor="title" {...bad("title")} className="sm:col-span-2">
          <Input {...aria("title")} defaultValue={project?.title} />
        </Field>
        <Field label="Service" htmlFor="categoryId" {...bad("categoryId")}>
          <Select {...aria("categoryId")} defaultValue={project?.categoryId}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Made for" htmlFor="projectType" {...bad("projectType")}>
          <Select {...aria("projectType")} defaultValue={project?.projectType}>
            <option>Client Project</option>
            <option>Independent Project</option>
          </Select>
        </Field>
        <Field label="Card label" htmlFor="label" hint="For example: Commercial / Education" {...bad("label")}>
          <Input {...aria("label")} defaultValue={project?.label} />
        </Field>
        <Field label="Page address" htmlFor="slug" hint="Leave empty to use the name" {...bad("slug")}>
          <Input {...aria("slug")} defaultValue={project?.slug} />
        </Field>
        <Field label="Your role" htmlFor="role" {...bad("role")}>
          <Input {...aria("role")} defaultValue={project?.role} />
        </Field>
        <Field label="Year" htmlFor="year" {...bad("year")}>
          <Input {...aria("year")} inputMode="numeric" defaultValue={project?.year ?? String(new Date().getFullYear())} />
        </Field>
        <Field label="Description" htmlFor="description" {...bad("description")} className="sm:col-span-2">
          <Textarea {...aria("description")} defaultValue={project?.description} />
        </Field>
      </Section>

      <Section title="Case study">
        <Field label="Challenge" htmlFor="challenges" {...bad("challenges")}>
          <Textarea {...aria("challenges")} defaultValue={project?.challenges} />
        </Field>
        <Field label="Solution" htmlFor="solution" {...bad("solution")}>
          <Textarea {...aria("solution")} defaultValue={project?.solution} />
        </Field>
        <Field label="Technologies" htmlFor="technologies" hint="One per line" {...bad("technologies")}>
          <Textarea {...aria("technologies")} defaultValue={project?.technologies.join("\n")} />
        </Field>
        <Field label="Features" htmlFor="features" hint="One per line" {...bad("features")}>
          <Textarea {...aria("features")} defaultValue={project?.features.join("\n")} />
        </Field>
      </Section>

      <Section title="Links and visibility">
        <Field label="Live website" htmlFor="liveUrl" {...bad("liveUrl")}>
          <Input {...aria("liveUrl")} type="url" inputMode="url" placeholder="https://" defaultValue={project?.liveUrl} />
        </Field>
        <Field label="GitHub" htmlFor="githubUrl" {...bad("githubUrl")}>
          <Input {...aria("githubUrl")} type="url" inputMode="url" placeholder="https://" defaultValue={project?.githubUrl} />
        </Field>
        <Field label="Status" htmlFor="status" {...bad("status")}>
          <Select {...aria("status")} defaultValue={project?.status ?? "draft"}>
            <option value="draft">Draft, hidden from the site</option>
            <option value="published">Published</option>
          </Select>
        </Field>
        <div className="flex items-end">
          <Checkbox name="featured" label="Featured project" defaultChecked={project?.featured} />
        </div>
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/projects" label={project ? "Save changes" : "Add project"}>
        {project && <ConfirmDelete what={project.title} action={deleteProject.bind(null, project.id)} />}
      </SaveBar>
    </form>
  );
}
