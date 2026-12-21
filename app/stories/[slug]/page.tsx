import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { stories } from "@/data/stories";
import { getMediaUrl } from "@/lib/media";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: story.title,
    description: story.excerpt,
    openGraph: {
      title: story.title,
      description: story.excerpt,
      images: [getMediaUrl(story)],
    },
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();

  return (
    <article className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-obsidian"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Stories</span>
        </Link>

        <div className="mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-emerald-accent">
          <span>{story.category}</span>
          <span className="text-obsidian/30">·</span>
          <span className="text-muted">{story.date}</span>
          <span className="text-obsidian/30">·</span>
          <span className="text-muted">{story.readTime}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-obsidian sm:text-5xl">
          {story.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-obsidian/75">
          {story.excerpt}
        </p>

        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl bg-obsidian shadow-md">
          <Image
            src={getMediaUrl(story)}
            alt={story.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-[1.8] text-obsidian/85 sm:text-lg">
          {story.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
