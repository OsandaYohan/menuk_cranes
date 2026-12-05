import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { Suspense } from "react";
import { Catalogue, CatalogueSkeleton } from "@/components/CatalogueSection";
import { CraneCard } from "@/components/CraneCard";
import { CraneGallery } from "@/components/CraneGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { VideoSlot } from "@/components/VideoSlot";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhatsAppCallout } from "@/components/WhatsAppCallout";
import { FileIcon, PhoneIcon } from "@/components/icons";
import { brandBlurbs } from "@/lib/content";
import { craneName, craneTitle, formatNumber, tempCranePhoto, typeLabel } from "@/lib/crane";
import { getAllCranes, getCrane } from "@/lib/data";
import { brands, conditions, labelFor, type Brand } from "@/lib/options";
import { site } from "@/lib/site";
import type { CraneDetail } from "@/lib/types";
import { urlFor } from "@/sanity/image";

const isBrand = (slug: string): slug is Brand => brands.some((b) => b.value === slug);

/** Static export: only brands and cranes known at build time exist. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const cranes = await getAllCranes();
  return [...brands.map((b) => ({ slug: b.value })), ...cranes.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({ params }: PageProps<"/cranes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (isBrand(slug)) {
    const name = labelFor(brands, slug);
    return {
      title: `${name} Cranes for Sale in Sri Lanka`,
      description: `Used ${name} cranes for sale in Sri Lanka, imported from Japan by Menuk Cranes. Contact for price.`,
      alternates: { canonical: `/cranes/${slug}` },
    };
  }
  const crane = await getCrane(slug);
  if (!crane) return { title: "Crane not found" };
  const title = `${craneTitle(crane)} for Sale`;
  const description =
    crane.summary ||
    [`${craneTitle(crane)}${crane.craneType ? `, ${typeLabel(crane.craneType).toLowerCase()}` : ""}`, crane.capacityTonnes ? `${crane.capacityTonnes} t capacity` : "", "imported from Japan. Contact Menuk Cranes for price."]
      .filter(Boolean)
      .join(", ");
  const image = crane.mainImage?.asset ? urlFor(crane.mainImage).width(1200).height(630).url() : undefined;
  return {
    title,
    description,
    alternates: { canonical: `/cranes/${crane.slug}` },
    openGraph: { title, description, images: image ? [{ url: image, width: 1200, height: 630 }] : undefined },
  };
}

export default async function CraneSlugPage({ params }: PageProps<"/cranes/[slug]">) {
  const { slug } = await params;
  if (isBrand(slug)) return <BrandPage brand={slug} />;
  const crane = await getCrane(slug);
  if (!crane) notFound();
  return <CraneDetailView crane={crane} />;
}

function BrandPage({ brand }: { brand: Brand }) {
  const name = labelFor(brands, brand);
  return (
    <>
      <PageHeader slot="headerCranes" title={`${name} Cranes for Sale`} intro={brandBlurbs[brand]} crumbs={[{ href: "/cranes", label: "Cranes for Sale" }, { label: name }]} />
      <section className="py-12 sm:py-16">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-2">
            <Link href="/cranes" className="rounded-full border border-steel-200 px-4 py-1.5 text-sm hover:border-ink">All brands</Link>
            {brands.map((b) => (
              <Link
                key={b.value}
                href={`/cranes/${b.value}`}
                aria-current={b.value === brand ? "page" : undefined}
                className={`rounded-full px-4 py-1.5 text-sm ${b.value === brand ? "bg-ink text-white" : "border border-steel-200 hover:border-ink"}`}
              >
                {b.title}
              </Link>
            ))}
          </div>
          <Suspense fallback={<CatalogueSkeleton />}>
            <Catalogue brand={brand} />
          </Suspense>
        </div>
      </section>
      <WhatsAppCallout title={`Looking for a specific ${name} crane?`} />
    </>
  );
}

function CraneDetailView({ crane }: { crane: CraneDetail }) {
  const name = craneName(crane);
  const title = craneTitle(crane);
  const images = [crane.mainImage, ...(crane.gallery ?? [])].filter((i): i is NonNullable<typeof i> => Boolean(i?.asset));

  const specs = [
    { label: "Brand", value: labelFor(brands, crane.brand) },
    { label: "Model", value: crane.model },
    crane.craneType && { label: "Type", value: typeLabel(crane.craneType) },
    crane.capacityTonnes != null && { label: "Maximum capacity", value: `${crane.capacityTonnes} tonnes` },
    crane.boomLength && { label: "Boom length", value: crane.boomLength },
    crane.maxLiftHeight && { label: "Maximum lift height", value: crane.maxLiftHeight },
    crane.year && { label: "Year", value: String(crane.year) },
    crane.hours != null && { label: "Operating hours", value: formatNumber(crane.hours) },
    crane.engine && { label: "Engine", value: crane.engine },
    crane.drive && { label: "Drive / steering", value: crane.drive },
    crane.operatingWeight && { label: "Operating weight", value: crane.operatingWeight },
    crane.condition && { label: "Condition", value: labelFor(conditions, crane.condition) },
    crane.location && { label: "Location", value: crane.location },
    crane.reference && { label: "Stock reference", value: crane.reference },
    ...(crane.extraSpecs ?? []).map((s) => ({ label: s.label, value: s.value })),
  ].filter(Boolean) as { label: string; value: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    brand: { "@type": "Brand", name: labelFor(brands, crane.brand) },
    model: crane.model,
    sku: crane.reference,
    description: crane.summary,
    category: crane.craneType ? typeLabel(crane.craneType) : "Crane",
    url: `${site.url}/cranes/${crane.slug}`,
    image: images.map((i) => urlFor(i).width(1600).height(1200).url()),
    itemCondition: "https://schema.org/UsedCondition",
    productionDate: crane.year ? String(crane.year) : undefined,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="border-b border-steel-100 bg-steel-50">
        <nav aria-label="Breadcrumb" className="container-x py-3 text-xs text-steel-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link href="/" className="hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/cranes" className="hover:text-ink">Cranes for Sale</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={`/cranes/${crane.brand}`} className="hover:text-ink">{labelFor(brands, crane.brand)}</Link></li>
            <li aria-hidden>/</li>
            <li className="text-ink">{name}</li>
          </ol>
        </nav>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-x grid gap-10 lg:grid-cols-[3fr_2fr]">
          <CraneGallery images={images} name={title} fallback={tempCranePhoto(crane.brand)} />

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={crane.status} />
              {crane.craneType && <span className="text-sm text-steel-500">{typeLabel(crane.craneType)}</span>}
            </div>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{name}</h1>
            {crane.year && <p className="mt-1 text-lg text-steel-700">{crane.year}{crane.reference ? ` · Ref ${crane.reference}` : ""}</p>}
            {crane.summary && <p className="mt-4 text-steel-700">{crane.summary}</p>}

            <div className="mt-6 rounded-lg border border-steel-100 bg-steel-50 p-5">
              <p className="text-xs font-semibold tracking-wide text-steel-500 uppercase">Price</p>
              <p className="mt-1 font-display text-2xl font-bold">Contact for price</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <WhatsAppButton crane={crane} label="WhatsApp us" size="lg" className="w-full" />
                <a href={site.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-md border border-steel-300 bg-white px-6 py-3.5 font-semibold hover:border-ink">
                  <PhoneIcon className="h-5 w-5" /> Call us
                </a>
              </div>
              <a href="#enquire" className="mt-3 block text-center text-sm font-semibold text-brand-dark hover:underline">Or send a quote request</a>
            </div>

            {specs.length > 0 && (
              <div className="mt-8">
                <h2 className="text-xl font-bold">Key specifications</h2>
                <dl className="mt-3 divide-y divide-steel-100 rounded-lg border border-steel-100">
                  {specs.map((s) => (
                    <div key={s.label} className="grid grid-cols-2 gap-4 px-4 py-2.5 text-sm">
                      <dt className="text-steel-500">{s.label}</dt>
                      <dd className="font-semibold">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {crane.loadChartUrl && (
              <a href={`${crane.loadChartUrl}?dl=`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:text-brand-dark">
                <FileIcon className="h-5 w-5" /> Download load chart (PDF)
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-steel-100 py-12 sm:py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[3fr_2fr]">
          <div className="space-y-10">
            {crane.description && crane.description.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold">About this crane</h2>
                <div className="prose-custom mt-4 space-y-4 leading-relaxed text-steel-700 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-ink [&_ul]:list-disc [&_ul]:pl-5">
                  <PortableText value={crane.description} />
                </div>
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold">Video</h2>
              <VideoSlot url={crane.videoUrl} title={`${title} video`} className="mt-4" />
            </div>
          </div>
          <div id="enquire" className="scroll-mt-28">
            <EnquiryForm kind="quote" crane={`${title}${crane.reference ? `, ref ${crane.reference}` : ""}`} title="Request a quote" />
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <SimilarCranes crane={crane} />
      </Suspense>

      <WhatsAppCallout title="Have a question about this crane?" text={`Message us on WhatsApp at ${site.phoneDisplay} and mention the ${title}.`} />
    </>
  );
}

async function SimilarCranes({ crane }: { crane: CraneDetail }) {
  const all = (await getAllCranes()).filter((c) => c._id !== crane._id && c.status !== "sold");
  const score = (c: (typeof all)[number]) => (c.brand === crane.brand ? 2 : 0) + (c.craneType === crane.craneType ? 1 : 0);
  const similar = all.sort((a, b) => score(b) - score(a)).slice(0, 3);
  if (similar.length === 0) return null;
  return (
    <section className="bg-steel-50 py-12 sm:py-16">
      <div className="container-x">
        <h2 className="mb-8 text-3xl font-bold">Similar cranes</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similar.map((c) => <li key={c._id}><CraneCard crane={c} /></li>)}
        </ul>
      </div>
    </section>
  );
}
