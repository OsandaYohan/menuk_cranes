import type { Metadata } from "next";
import { Suspense } from "react";
import { ImageSlot } from "@/components/ImageSlot";
import { PageHeader } from "@/components/PageHeader";
import { VideoSlot } from "@/components/VideoSlot";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects and Gallery",
  description: "Cranes supplied by Menuk Cranes at work on sites around Sri Lanka.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader slot="headerProjects" title="Projects and Gallery" intro="Our cranes at work. Photos and videos from the field." crumbs={[{ label: "Projects" }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <Suspense fallback={<PlaceholderGrid />}>
            <ProjectGrid />
          </Suspense>
        </div>
      </section>
      <WhatsAppCallout />
    </>
  );
}

async function ProjectGrid() {
  const projects = await getProjects();
  if (projects.length === 0) return <PlaceholderGrid />;
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <li key={p._id}>
          {p.videoUrl && !p.images?.length ? (
            <VideoSlot url={p.videoUrl} title={p.title} />
          ) : (
            <ImageSlot ratio="3/2" image={p.images?.[0]} alt={p.title} className="rounded-lg" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          )}
          <h2 className="mt-3 text-lg font-bold">{p.title}</h2>
          {p.caption && <p className="mt-1 text-sm text-steel-700">{p.caption}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Layout preview until Menuk adds projects in the Studio. */
function PlaceholderGrid() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <li key={i}>
          <ImageSlot ratio="3/2" alt="Project photo" label="Project photo" className="rounded-lg" />
        </li>
      ))}
    </ul>
  );
}
