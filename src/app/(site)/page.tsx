import Link from "next/link";
import { Suspense } from "react";
import { CraneCard, CraneCardSkeleton } from "@/components/CraneCard";
import { EmptyStock } from "@/components/EmptyStock";
import { Faq, faqJsonLd } from "@/components/Faq";
import { HeroSearch } from "@/components/HeroSearch";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { VideoSlot } from "@/components/VideoSlot";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { brandBlurbs, faqs, importSteps, whyMenuk } from "@/lib/content";
import { getAllCranes, getProjects } from "@/lib/data";
import { brands } from "@/lib/options";
import { site } from "@/lib/site";
import { getSiteImages, slotAlt } from "@/lib/siteImages";

export default async function HomePage() {
  const images = await getSiteImages();
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      {/* Hero: 16:9 photo on desktop, 4:5 crop on mobile */}
      <section className="relative isolate bg-ink">
        <ImageSlot
          ratio="16/9"
          ratioClassName="aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(80vh,760px)]"
          image={images.homeHero}
          alt={slotAlt("homeHero")}
          priority
          className="opacity-45"
          compact
        />
        <div className="absolute inset-0 -z-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="absolute inset-0 flex items-end sm:items-center">
          <div className="container-x pb-10 sm:pb-0">
            <div className="max-w-3xl">
              <p className="eyebrow mb-3 text-brand">Sri Lanka&apos;s trusted crane importer</p>
              <h1 className="text-4xl leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-7xl">
                Japanese Engineering.
                <br />
                <span className="text-brand">Sri Lankan Expertise.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base text-steel-200 sm:text-lg">
                Used Kato, Tadano and Kobelco cranes imported directly from Japan, with spare parts and support after the sale.
              </p>
              <div className="mt-7 hidden sm:block">
                <HeroSearch />
              </div>
              <div className="mt-6 flex flex-wrap gap-3 sm:hidden">
                <ButtonLink href="/cranes" size="lg">View cranes for sale</ButtonLink>
                <WhatsAppButton size="lg" label="WhatsApp" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured cranes */}
      <Section>
        <SectionHeading eyebrow="In stock" title="Cranes for sale" intro="Current stock at our yard and cranes arriving from Japan." action={{ href: "/cranes", label: "View all cranes" }} />
        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedCranes />
        </Suspense>
      </Section>

      {/* Brand strip */}
      <section className="border-y border-steel-100 bg-steel-50 py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our brands" title="Kato, Tadano and Kobelco" />
          <div className="grid gap-6 md:grid-cols-3">
            {brands.map((b) => (
              <Link key={b.value} href={`/cranes/${b.value}`} className="group flex flex-col rounded-lg border border-steel-100 bg-white p-6 transition hover:border-ink hover:shadow-md">
                {/* Brand logo slot: transparent PNG or SVG, 400 px wide */}
                <div className="placeholder-surface flex h-16 w-40 items-center justify-center rounded" role="img" aria-label={`${b.title} logo`}>
                  <span className="font-display text-2xl font-extrabold tracking-wider text-steel-700 uppercase">{b.title}</span>
                </div>
                <p className="mt-5 flex-1 text-steel-700">{brandBlurbs[b.value]}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:text-brand-dark">
                  {b.title} cranes for sale <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Menuk + since 2003 */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">Why Menuk Cranes</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Importing Japanese cranes for Sri Lanka since {site.since}</h2>
            <p className="mt-4 text-steel-700">
              We have supplied Japanese cranes and heavy machinery to Sri Lankan buyers since {site.since}, with quality machines and support that continues after the sale.
            </p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {whyMenuk.map((w) => (
                <li key={w.title}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-soft text-brand-dark"><CheckIcon className="h-5 w-5" /></span>
                  <h3 className="mt-3 text-lg font-bold">{w.title}</h3>
                  <p className="mt-1 text-sm text-steel-700">{w.text}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="outline" className="mt-8">About Menuk Cranes</ButtonLink>
          </div>
          <ImageSlot ratio="3/2" image={images.homeYard} alt={slotAlt("homeYard")} className="rounded-lg" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </Section>

      {/* How importing works */}
      <section className="bg-ink-2 py-16 text-white sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="From Japan to your site" light />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {importSteps.map((s, i) => (
              <li key={s.title} className="rounded-lg border border-white/10 bg-white/5 p-6">
                <span className="font-display text-sm font-bold text-brand">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-steel-200">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <ButtonLink href="/services#import-on-order" variant="primary">Ask us to source a crane</ButtonLink>
          </div>
        </div>
      </section>

      {/* Machines at work */}
      <Section>
        <SectionHeading eyebrow="Machines at work" title="Our cranes on the job" action={{ href: "/projects", label: "See all projects" }} />
        <Suspense fallback={<WorkGrid />}>
          <MachinesAtWork />
        </Suspense>
      </Section>

      {/* Testimonials are left out until real customer quotes exist. */}

      {/* FAQ preview */}
      <section className="bg-steel-50 py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow mb-2">FAQ</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Questions buyers ask</h2>
            <p className="mt-3 text-steel-700">Can&apos;t see your question? Ask us on WhatsApp.</p>
            <Link href="/faq" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold hover:text-brand-dark">
              All questions <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <WhatsAppCallout />
    </>
  );
}

async function FeaturedCranes() {
  const all = await getAllCranes();
  const stock = all.filter((c) => c.status !== "sold");
  const featured = [...stock.filter((c) => c.featured), ...stock.filter((c) => !c.featured)].slice(0, 6);
  if (featured.length === 0) return <EmptyStock />;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((c) => (
        <li key={c._id}><CraneCard crane={c} /></li>
      ))}
    </ul>
  );
}

function FeaturedSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => <CraneCardSkeleton key={i} />)}
    </div>
  );
}

async function MachinesAtWork() {
  const projects = await getProjects();
  const video = projects.find((p) => p.videoUrl)?.videoUrl;
  const photos = projects.flatMap((p) => (p.images ?? []).map((img) => ({ img, title: p.title }))).slice(0, 4);
  return <WorkGrid video={video} photos={photos} />;
}

function WorkGrid({ video, photos = [] }: { video?: string; photos?: { img: NonNullable<Awaited<ReturnType<typeof getProjects>>[number]["images"]>[number]; title: string }[] }) {
  const slots = Array.from({ length: 4 }, (_, i) => photos[i]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <VideoSlot url={video} title="Menuk Cranes machines at work" />
      <div className="grid grid-cols-2 gap-4">
        {slots.map((p, i) => (
          <ImageSlot key={p?.img._key ?? i} ratio="3/2" image={p?.img} alt={p?.title ?? "Crane at work"} label="Project photo" className="rounded-lg" sizes="(min-width: 1024px) 25vw, 50vw" compact />
        ))}
      </div>
    </div>
  );
}
