import GlazmarkSite from "@/components/GlazmarkSite";
import { FAQ_ITEMS } from "@/data/fenestration";
import { buildFaqSchema } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(FAQ_ITEMS)),
        }}
      />
      <GlazmarkSite />
    </>
  );
}
