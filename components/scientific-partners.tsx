import { scientificPartners } from "@/lib/scientific-partners";

export default function ScientificPartners() {
  return (
    <section
      className="scientific-partners section"
      id="scientific-partners"
      aria-labelledby="scientific-partners-title"
    >
      <div className="container">
        <div className="scientific-partners-heading">
          <h2 id="scientific-partners-title">Scientific partners</h2>
          <p>
            Discover the medical, academic and professional organisations in{" "}
            <a href="https://ilamed.org.in/" target="_blank" rel="noreferrer">
              ILAMED’s scientific network
            </a>.
          </p>
        </div>
        <ul className="scientific-partners-grid" aria-label="Scientific partner organisations">
          {scientificPartners.map((partner) => (
            <li key={partner.image}>
              <img
                src={partner.image}
                alt={partner.name}
                width="280"
                height="150"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
