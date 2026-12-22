"use client";

import { useActionState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, CheckList, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import ImageField from "@/components/admin/ImageField";
import { Field, Input, Textarea } from "@/components/ui/Input";
import { deleteMember, saveMember } from "@/lib/admin/people-actions";
import type { TeamMemberDoc, WithId } from "@/lib/db/schema";

type Member = WithId<TeamMemberDoc>;
type ProjectChoice = { id: number; title: string; draft: boolean; teamIds: string[] };

const SOCIALS = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["behance", "Behance"],
  ["dribbble", "Dribbble"],
  ["instagram", "Instagram"],
  ["website", "Own website"],
] as const;

export default function MemberForm({ member, photo, projects }: { member?: Member; photo: string; projects: ProjectChoice[] }) {
  const [state, action, pending] = useActionState(saveMember.bind(null, member?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Photo">
        <ImageField name="photo" single label="Add a photo" ratios={[{ label: "4:5", value: 4 / 5 }, { label: "1:1", value: 1 }]} initial={photo ? [photo] : []} {...bad("photo")} />
      </Section>

      <Section title="About">
        <Field label="Name" htmlFor="name" {...bad("name")}>
          <Input {...aria("name")} defaultValue={member?.name} autoComplete="off" />
        </Field>
        <Field label="Role" htmlFor="role" hint="For example: UI/UX Designer" {...bad("role")}>
          <Input {...aria("role")} defaultValue={member?.role} />
        </Field>
        <Field label="One line about them" htmlFor="shortBio" hint="Shown on the team card" {...bad("shortBio")} className="sm:col-span-2">
          <Input {...aria("shortBio")} defaultValue={member?.shortBio} />
        </Field>
        <Field label="Bio" htmlFor="bio" hint="Shown on their own page" {...bad("bio")} className="sm:col-span-2">
          <Textarea {...aria("bio")} rows={5} defaultValue={member?.bio} />
        </Field>
        <Field label="City" htmlFor="location" {...bad("location")}>
          <Input {...aria("location")} defaultValue={member?.location} placeholder="Jabalpur, India" />
        </Field>
        <Field label="Experience" htmlFor="experience" {...bad("experience")}>
          <Input {...aria("experience")} defaultValue={member?.experience} placeholder="3+ years" />
        </Field>
      </Section>

      <Section title="Skills">
        <Field label="Skills" htmlFor="skills" hint="One per line" {...bad("skills")}>
          <Textarea {...aria("skills")} rows={5} defaultValue={member?.skills.map((skill) => skill.name).join("\n")} />
        </Field>
        <Field label="Tools" htmlFor="tools" hint="One per line, for example Figma" {...bad("tools")}>
          <Textarea {...aria("tools")} rows={5} defaultValue={member?.tools.join("\n")} />
        </Field>
      </Section>

      <Section title="Projects they worked on">
        <p className="-mt-2 text-xs text-muted sm:col-span-2">Ticked projects show on their page. Each project also shows who built it.</p>
        <CheckList
          name="projects"
          options={projects.map((project) => ({ value: project.id, label: project.title, note: project.draft ? "Draft" : undefined }))}
          initial={member ? projects.filter((project) => project.teamIds.includes(member.id)).map((project) => project.id) : []}
          empty="No projects yet. Add them under Projects."
        />
      </Section>

      <Section title="Links">
        {SOCIALS.map(([key, label]) => (
          <Field key={key} label={label} htmlFor={key} {...bad(key)}>
            <Input {...aria(key)} type="url" inputMode="url" placeholder="https://" defaultValue={member?.socials[key]} />
          </Field>
        ))}
      </Section>

      <Section title="On the site">
        <Field label="Page address" htmlFor="slug" hint={`imxcode.in/team/${member?.id ?? "name"}. Leave empty to use the name`} {...bad("slug")}>
          <Input {...aria("slug")} defaultValue={member?.id} />
        </Field>
        <div className="flex items-end">
          <Checkbox name="published" label="Show on the site" defaultChecked={member?.published ?? true} />
        </div>
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/team" label={member ? "Save changes" : "Add member"}>
        {member && <ConfirmDelete what={member.name} action={deleteMember.bind(null, member.id)} />}
      </SaveBar>
    </form>
  );
}
