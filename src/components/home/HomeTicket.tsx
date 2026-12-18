import { CheckoutButton } from "@/components/CheckoutButton";
import { Section } from "@/components/Section";
import { tickets } from "@/data/tickets";

export function HomeTicket() {
  return (
    <Section
      id="ticket"
      index="06"
      eyebrow="Ticket"
      title="購入は、公式の決済ページで。"
      tone="river"
      action={{ href: "/ticket", label: "チケットの案内" }}
    >
      <div className="ticket-grid">
        {tickets.map((tier) => (
          <article className="ticket-card" key={tier.id}>
            <h3>{tier.name}</h3>
            <p className="price">{tier.priceLabel}</p>
            {tier.note ? <p>{tier.note}</p> : null}
          </article>
        ))}
      </div>
      <CheckoutButton onDark />
    </Section>
  );
}
