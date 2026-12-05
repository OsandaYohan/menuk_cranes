import { WhatsAppButton } from "./WhatsAppButton";
import { ButtonLink } from "./ui";

export function EmptyStock({ title = "Stock list is being updated", message }: { title?: string; message?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-steel-300 bg-steel-50 px-6 py-14 text-center">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-steel-700">
        {message ?? "Our current cranes will be listed here shortly. Tell us the crane you need and we will share what is available or arriving from Japan."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <WhatsAppButton label="Ask on WhatsApp" />
        <ButtonLink href="/quote" variant="outline">Request a quote</ButtonLink>
      </div>
    </div>
  );
}
