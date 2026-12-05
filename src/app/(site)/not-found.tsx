import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="container-x max-w-xl text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-2 text-4xl font-extrabold">We couldn&apos;t find that page</h1>
        <p className="mt-3 text-steel-700">The crane may have been sold or the link may be out of date.</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/cranes">See cranes for sale</ButtonLink>
          <ButtonLink href="/" variant="outline">Home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
