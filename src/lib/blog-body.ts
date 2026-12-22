/**
 * Articles are written in one box: a line starting with "## " starts a new
 * heading, and an empty line starts a new paragraph.
 */
export type ArticleSection = { heading: string; paragraphs: string[] };

export function sectionsToBody(sections: ArticleSection[]) {
  return sections
    .map((section) => [section.heading ? `## ${section.heading}` : "", ...section.paragraphs].filter(Boolean).join("\n\n"))
    .join("\n\n");
}

export function bodyToSections(body: string): ArticleSection[] {
  const sections: ArticleSection[] = [];
  let current: ArticleSection = { heading: "", paragraphs: [] };
  let paragraph: string[] = [];

  const endParagraph = () => {
    if (paragraph.length) current.paragraphs.push(paragraph.join(" "));
    paragraph = [];
  };

  for (const raw of body.replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.trim();
    const heading = line.match(/^#{1,3}\s+(.*)$/);
    if (heading) {
      endParagraph();
      if (current.heading || current.paragraphs.length) sections.push(current);
      current = { heading: heading[1].trim(), paragraphs: [] };
    } else if (!line) {
      endParagraph();
    } else {
      paragraph.push(line);
    }
  }
  endParagraph();
  if (current.heading || current.paragraphs.length) sections.push(current);
  return sections;
}

/** About 200 words a minute, the usual figure for reading on screen */
export function readingTime(body: string) {
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
