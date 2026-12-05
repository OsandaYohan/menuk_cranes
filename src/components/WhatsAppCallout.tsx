import { site } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";
import { ButtonLink } from "./ui";

export function WhatsAppCallout({ title = "Looking for a specific crane?", text }: { title?: string; text?: string }) {
  return (
    <section className="bg-ink py-14 text-white sm:py-16">
      <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-3 text-steel-200">
            {text ?? `Message us on WhatsApp at ${site.phoneDisplay} with the brand, model or capacity you need. We will share what is in stock or arriving from Japan.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton size="lg" label="Chat on WhatsApp" />
          <ButtonLink href="/quote" variant="ghost-light" size="lg">Request a quote</ButtonLink>
        </div>
      </div>
    </section>
  );
}
