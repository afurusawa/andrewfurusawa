import type { Metadata } from "next";
import { AUTO_BATTLER_SERIES } from "../../config/blogSeries";
import { SITE_NAME } from "../../config/site";
import { getPublishedAutoBattlerEntries } from "../../lib/blogCatalogue";
import { BlogIndex } from "../blog/BlogIndex";

export const metadata: Metadata = {
  title: `${AUTO_BATTLER_SERIES.title} · ${SITE_NAME}`,
  description: "Development notes from building Incremental Auto Battler.",
  alternates: {
    canonical: AUTO_BATTLER_SERIES.href,
  },
};

export default function AutoBattlerTimeline() {
  return (
    <BlogIndex
      entries={getPublishedAutoBattlerEntries()}
      title={AUTO_BATTLER_SERIES.title}
      parent={{ href: "/blog", label: "Writing" }}
    />
  );
}
