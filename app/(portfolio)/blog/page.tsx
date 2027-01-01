import type { Metadata } from "next";
import { AUTO_BATTLER_SERIES } from "../../config/blogSeries";
import { getPublishedBlogEntries } from "../../lib/blogCatalogue";
import { SITE_NAME } from "../../config/site";
import { BlogIndex } from "./BlogIndex";

export const metadata: Metadata = {
  title: `Writing · ${SITE_NAME}`,
  description: "Notes and longer writing from Andrew Furusawa.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return (
    <BlogIndex
      entries={getPublishedBlogEntries()}
      title="Writing"
      parent={{ href: "/", label: "Home" }}
    >
      <p className="mt-6 text-[0.9375rem] text-body">
        <a
          href={AUTO_BATTLER_SERIES.href}
          className="underline decoration-1 underline-offset-4 hover:text-heading"
        >
          {AUTO_BATTLER_SERIES.title}
        </a>
      </p>
    </BlogIndex>
  );
}
