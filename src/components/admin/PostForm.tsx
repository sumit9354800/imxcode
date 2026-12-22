"use client";

import { useActionState, useState } from "react";
import ConfirmDelete from "@/components/admin/ConfirmDelete";
import { Checkbox, keepValues, SaveBar, Section, useFocusFirstError } from "@/components/admin/FormParts";
import ImageField from "@/components/admin/ImageField";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import { deletePost, savePost } from "@/lib/admin/people-actions";
import { bodyToSections, readingTime, sectionsToBody } from "@/lib/blog-body";
import type { PostDoc, WithId } from "@/lib/db/schema";

type Post = WithId<PostDoc>;

const CATEGORIES = ["Web Development", "UI/UX", "Business", "SEO", "Technology", "Creative"];

export default function PostForm({ post, cover, authors }: { post?: Post; cover: string; authors: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(savePost.bind(null, post?.id ?? null), {});
  const form = useFocusFirstError(state);
  const errors = state.errors ?? {};
  const bad = (name: string) => ({ error: errors[name] });
  const aria = (name: string) => ({ id: name, name, "aria-invalid": errors[name] ? true : undefined });
  const [body, setBody] = useState(post ? sectionsToBody(post.sections) : "");
  const headings = bodyToSections(body).filter((section) => section.heading).length;

  return (
    <form ref={form} onSubmit={keepValues(action)} noValidate className="space-y-3">
      <Section title="Cover picture">
        <ImageField name="cover" single label="Add a cover" ratios={[{ label: "16:10", value: 16 / 10 }, { label: "16:9", value: 16 / 9 }]} initial={cover ? [cover] : []} {...bad("cover")} />
      </Section>

      <Section title="Article">
        <Field label="Title" htmlFor="title" {...bad("title")} className="sm:col-span-2">
          <Input {...aria("title")} defaultValue={post?.title} />
        </Field>
        <Field label="Short summary" htmlFor="excerpt" hint="Shown on the article card and in Google" {...bad("excerpt")} className="sm:col-span-2">
          <Textarea {...aria("excerpt")} rows={3} defaultValue={post?.excerpt} />
        </Field>
        <Field
          label="Text"
          htmlFor="body"
          hint="Start a line with ## for a heading. Leave an empty line between paragraphs."
          {...bad("body")}
          className="sm:col-span-2"
        >
          <Textarea
            {...aria("body")}
            rows={18}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder={"## Why speed matters\n\nPeople leave a slow site within seconds...\n\nA second paragraph...\n\n## What to do about it\n\n..."}
            className="font-mono text-sm leading-6"
          />
        </Field>
        <p className="-mt-2 text-xs text-muted sm:col-span-2">
          {body.trim() ? `${headings} ${headings === 1 ? "heading" : "headings"} · about ${readingTime(body)}` : "Nothing written yet"}
        </p>
      </Section>

      <Section title="Details">
        <Field label="Category" htmlFor="category" {...bad("category")}>
          <Select {...aria("category")} defaultValue={post?.category ?? CATEGORIES[0]}>
            {CATEGORIES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </Field>
        <Field label="Written by" htmlFor="authorId" {...bad("authorId")}>
          <Select {...aria("authorId")} defaultValue={post?.authorId ?? ""}>
            <option value="">IMX Digital Studio</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Date" htmlFor="date" {...bad("date")}>
          <Input {...aria("date")} type="date" defaultValue={post?.date ?? new Date().toISOString().slice(0, 10)} />
        </Field>
        <Field label="Reading time" htmlFor="readTime" hint="Leave empty and it is worked out" {...bad("readTime")}>
          <Input {...aria("readTime")} defaultValue={post?.readTime} placeholder={readingTime(body)} />
        </Field>
        <Field label="Page address" htmlFor="slug" hint="Leave empty to use the title. Old links keep working if you change it" {...bad("slug")} className="sm:col-span-2">
          <Input {...aria("slug")} defaultValue={post?.slug} />
        </Field>
        <Checkbox name="published" label="Show on the site" defaultChecked={post?.published ?? true} />
        <Checkbox name="featured" label="Big article at the top of the blog" defaultChecked={post?.featured} />
      </Section>

      <SaveBar state={state} pending={pending} cancelHref="/admin/blog" label={post ? "Save changes" : "Publish article"}>
        {post && <ConfirmDelete what={post.title} action={deletePost.bind(null, post.id)} />}
      </SaveBar>
    </form>
  );
}
