import { TicketCheck, Hand, GraduationCap, Gift, ReceiptText, Check } from "lucide-react";
import { registrationTiers, registrationRates, earlyBirdBenefits } from "@/lib/registration";

const formatINR = (amount: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(amount);
const benefitIcons = [Hand, GraduationCap, TicketCheck];

export default function RegistrationPricing({ registrationUrl }: { registrationUrl: string }) {
  return <div className="registration-pricing">
    <section className="rates-panel" id="registration-rates" aria-labelledby="rates-title">
      <div className="rates-heading">
        <h3 id="rates-title"><TicketCheck size={25} aria-hidden="true" />Conference Registration Rates</h3>
        <span><ReceiptText size={16} aria-hidden="true" />INR, excluding GST</span>
      </div>
      <p className="rates-periods" id="rates-periods">Super Early Bird: up to 31 January 2027. Early Bird: up to 31 July 2027. Regular: standard rates.</p>
      <table className="registration-rates-table" aria-describedby="rates-periods rates-tax-note">
        <caption className="visually-hidden">Conference, workshop, masterclass, exhibition and gala dinner fees in Indian Rupees, excluding GST.</caption>
        <thead><tr><th scope="col">Category</th>{registrationTiers.map(tier => <th scope="col" key={tier.id}><span>{tier.title}</span><small>{tier.note}</small></th>)}</tr></thead>
        <tbody>{registrationRates.map(row => <tr key={row.category}>
          <th scope="row">{row.category}</th>
          {row.prices.map((price, index) => <td key={registrationTiers[index].id}><span className="mobile-rate-label" aria-hidden="true">{registrationTiers[index].title}</span><strong>{formatINR(price)}</strong></td>)}
        </tr>)}</tbody>
      </table>
      <p className="rates-tax-note" id="rates-tax-note">All amounts are in Indian Rupees (INR), excluding GST. Applicable GST will be added during online checkout.</p>
    </section>

    <section className="early-bird-offer" aria-labelledby="early-bird-title">
      <div className="offer-intro"><div><span className="offer-label"><Gift size={18} aria-hidden="true" />Early Bird privileges</span><h3 id="early-bird-title">Super Early Bird Offer</h3><p>Register today for the World Congress of Aesthetic Medicine, powered by COSCON, and unlock these 3 complimentary privileges.</p></div><a className="button" href={registrationUrl} target="_blank" rel="noreferrer">Register Now</a></div>
      <div className="offer-benefits">{earlyBirdBenefits.map((benefit,index) => {
        const Icon = benefitIcons[index];
        return <div className="offer-benefit" key={benefit.title}><Icon size={30} strokeWidth={1.75} aria-hidden="true" /><h4>{benefit.title}</h4><p>{benefit.description}</p></div>;
      })}</div>
      <p className="offer-footer"><Check size={20} aria-hidden="true" />Register now and secure these exclusive benefits with your Super Early Bird registration.</p>
    </section>
  </div>;
}
