import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("de-AT", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default async function NeuesPage() {
  const stories = await prisma.story.findMany({
    orderBy: { postedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold text-stone-900">Neues</h1>
      <p className="mt-2 text-stone-600">
        Unsere Instagram Stories, archiviert &mdash; alles, was bei uns frisch
        reinkommt.
      </p>

      {stories.length === 0 ? (
        <p className="mt-10 text-stone-500">
          Noch keine Beiträge archiviert. Schau bald wieder vorbei!
        </p>
      ) : (
        <ul className="mt-10 space-y-4">
          {stories.map((story) => (
            <li
              key={story.id}
              className="flex gap-4 rounded-lg bg-stone-50 p-4 sm:gap-6"
            >
              <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md sm:h-32 sm:w-32">
                <Image
                  src={story.imageUrl}
                  alt={story.caption ?? "vonumadum Story"}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <div className="flex flex-col">
                <time className="text-xs text-stone-400">
                  {formatDate(story.postedAt)}
                </time>
                {story.caption && (
                  <p className="mt-1 text-stone-700">{story.caption}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
