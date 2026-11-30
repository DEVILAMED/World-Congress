"use client";

import { useEffect, useRef, useState } from "react";
import { programmeImages, feeCategories, gallery } from "@/lib/congress-images";
import RegistrationPricing from "@/components/registration-pricing";
import ScientificPartners from "@/components/scientific-partners";
import RegistrationBackground from "@/components/registration-background";
import {
  CalendarDays,
  MapPin,
  Mail,
  Phone,
  Menu,
  X,
  Globe2,
  MoveUpRight,
  Plus,
  Minus,
  CalendarPlus,
  Play,
  Check,
  ChevronLeft,
  ChevronRight,
  MicVocal,
  UsersRound,
  Building2,
  Stethoscope,
  ScanLine,
  Hand,
  TicketCheck,
  GraduationCap,
  UtensilsCrossed,
  ShieldCheck,
  ReceiptText,
  Camera,
  type LucideIcon,
} from "lucide-react";
import {
  congress,
  congressStatistics,
  registrationTerms,
  interests,
  programTracks,
} from "@/lib/congress";

const navigation = [
  ["About", "about"],
  ["Scientific Programme", "program"],
  ["Registration", "fees"],
  ["Venue", "venue"],
];
const statisticIcons = [MicVocal, UsersRound, Globe2, Building2];
const programmeIcons: Record<string, LucideIcon> = {
  clinical: Stethoscope,
  innovation: ScanLine,
  workshops: Hand,
};
const feeIcons: Record<string, LucideIcon> = {
  "Conference Registration": TicketCheck,
  "Hands-on Workshops": Hand,
  Masterclasses: GraduationCap,
  "Gala Dinner": UtensilsCrossed,
};
function ContentIcon({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return <Icon className={className} size={24} strokeWidth={1.75} aria-hidden="true" />;
}
function CongressBrand({ footer = false }: { footer?: boolean }) {
  return <a href="#" className={footer ? "brand footer-brand" : "brand"} aria-label="25th World Congress of Aesthetic Medicine 2027 home"><img className="brand-logo" src="/images/25th%20WCAM.png" alt="25th World Congress of Aesthetic Medicine, 2027" width="3508" height="842" /><span className="brand-sub">Powered by COSCON</span></a>;
}
function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const update = () =>
      setRemaining(
        Math.max(0, new Date(congress.startDate).getTime() - Date.now()),
      );
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  const values =
    remaining === null
      ? ["—", "—", "—", "—"]
      : [
          Math.floor(remaining / 86400000),
          Math.floor(remaining / 3600000) % 24,
          Math.floor(remaining / 60000) % 60,
          Math.floor(remaining / 1000) % 60,
        ].map((n) => String(n).padStart(2, "0"));
  return (
    <div className="countdown" aria-label="Time until the congress">
      {values.map((value, index) => (
        <div className="countdown-unit" key={index}>
          <span>{value}</span>
          <small>{["Days", "Hours", "Minutes", "Seconds"][index]}</small>
        </div>
      ))}
    </div>
  );
}

export default function CongressSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  useEffect(() => {
    const update = () => setHeaderScrolled(window.scrollY > 40);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const [activeTrack, setActiveTrack] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [draftReady, setDraftReady] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");
  const register = () => {
    setDraftReady(false);
    setFormError("");
    setRegistrationOpen(true);
    dialogRef.current?.showModal();
  };
  const closeDialog = () => {
    dialogRef.current?.close();
    setRegistrationOpen(false);
  };
  useEffect(() => {
    if (!registrationOpen) return;
    const old = document.body.style.overflowY;
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = old;
    };
  }, [registrationOpen]);
  const track = programTracks[activeTrack];
  const currentPhoto = gallery[galleryIndex];
  function prepareEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    if (!name || !email) {
      setFormError("Please enter your name and email address.");
      return;
    }
    const subject = encodeURIComponent(`WCAM 2027: ${form.get("interest")}`);
    const body = encodeURIComponent(
      `Hello COSCON team,\n\nI would like information about ${form.get("interest")} for WCAM 2027.\n\nName: ${name}\nEmail: ${email}\nQualification: ${form.get("qualification")}\n\n${form.get("message") || "Please share the next steps and current registration details."}\n\nThank you.`,
    );
    setDraftUrl(`mailto:${congress.email}?subject=${subject}&body=${body}`);
    setFormError("");
    setDraftReady(true);
  }
  function addToCalendar() {
    const event = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//COSCON//WCAM 2027//EN",
      "BEGIN:VEVENT",
      "UID:wcam2027@cosconcongress.com",
      "DTSTAMP:20261130T000000Z",
      "DTSTART;VALUE=DATE:20271112",
      "DTEND;VALUE=DATE:20271115",
      `SUMMARY:${congress.title}`,
      "LOCATION:Vivanta New Delhi\, Dwarka - By Taj\, India",
      `DESCRIPTION:For the confirmed timetable visit ${congress.officialWebsite}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([event], { type: "text/calendar;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "WCAM-2027.ics";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            <CalendarDays size={14} />
            {congress.dates}
            <span className="utility-location">
              <MapPin size={14} />
              {congress.city}
            </span>
          </span>
          <a href={`mailto:${congress.email}`}>
            <Mail size={14} />
            {congress.email}
          </a>
        </div>
      </div>
      <header className={`site-header${headerScrolled || menuOpen ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <CongressBrand />
          <nav
            id="mobile-menu"
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            aria-label="Main navigation"
          >
            {navigation.map(([label, id]) => (
              <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#gallery" onClick={() => setMenuOpen(false)}>
              Gallery
            </a>
            <button
              className="button nav-register"
              onClick={() => {
                setMenuOpen(false);
                register();
              }}
            >
              Contact us
            </button>
          </nav>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div
            className="hero-photo"
            data-slot="hero"
            data-alt="The supplied Vivanta New Delhi panorama at dusk"
          >
            <img
              src="/images/vivanta-header.webp"
              alt=""
              fetchPriority="high"
              width="1914"
              height="822"
            />
          </div>
          <div className="hero-wash" />
          <div className="container hero-content">
            <a href="#about" className="edition-link">
              <Globe2 size={16} />
              The Premier Global Congress of Aesthetic Medicine
            </a>
            <h1 id="hero-title">
              25th World Congress
              <br />
              of Aesthetic Medicine 2027
            </h1>
            <p className="powered-by">
              Powered by <strong>COSCON</strong>
            </p>
            <p>Advancing aesthetic medicine, together in the heart of India.</p>
            <div className="hero-meta">
              <span>
                <CalendarDays />
                {congress.dates}
              </span>
              <span>
                <MapPin />
                {congress.venue}
              </span>
            </div>
            <div className="hero-actions">
              <a className="button" href="#fees">
                Register Now
              </a>
              <a className="button button-outline" href="#program">
                Scientific Programme
              </a>
            </div>
            <div className="hero-bottom">
              <div className="hosted-by">
                <span>
                  Hosted by <strong>ISAM</strong>
                </span>
                <span>
                  In collaboration with <strong>UIME</strong>
                </span>
              </div>
              <button className="calendar-link" onClick={addToCalendar}>
                <CalendarPlus size={17} />
                Save the date
              </button>
            </div>
          </div>
        </section>
        <section className="congress-highlights" id="congress-highlights" aria-label="Congress highlights and countdown">
        <div
          className="container congress-statistics"
          aria-label="Congress at a glance"
        >
          {congressStatistics.map((stat, index) => (
            <div key={stat.label}>
              <ContentIcon icon={statisticIcons[index]} className="statistic-icon" />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="congress-band">
          <div className="container congress-band-inner">
            <p>
              The world comes together
              <br />{" "}
              <strong>in New Delhi.</strong>
            </p>
            <Countdown />
            <a href="#venue" className="band-link">
              Plan your congress visit
              <MoveUpRight size={19} />
            </a>
          </div>
        </div>
        </section>
        <section className="experience-section" aria-labelledby="experience-title"><div className="container"><h2 id="experience-title">Your congress. Your experience.</h2>            <div className="fee-categories" tabIndex={0} role="region" aria-label="Congress experiences">
              {feeCategories.map((category) => (
                <div key={category.title}>
                  <img
                    className="fee-card-image"
                    src={category.image}
                    style={{ objectPosition: category.position }}
                    alt={category.alt}
                    width="800"
                    height="500"
                    loading="lazy"
                  />
                  <div className="fee-card-content">
                    <div className="fee-card-heading"><ContentIcon icon={feeIcons[category.title]} /><h3>{category.title}</h3></div>
                    <a
                      href="#registration-rates"
                    >
                      View rates
                      <MoveUpRight size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <p className="fee-image-note">Photographs from past COSCON events. Arrangements for WCAM 2027 may differ.</p>
</div></section>
        <section className="section-band section-band-tint" id="about">
          <div className="about-section container section">
          <div className="about-intro">
            <div>
              <h2>
                A world of knowledge.
                <br />
                One shared purpose.
              </h2>
              <a
                className="text-link"
                href={congress.officialWebsite}
                target="_blank"
                rel="noreferrer"
              >
                Discover COSCON
                <MoveUpRight size={18} />
              </a>
            </div>
            <div>
              <p className="lead">
                Join the world's leading experts, renowned dermatologists,
                aesthetic physicians, plastic surgeons, and industry pioneers
                for an extraordinary gathering dedicated to advancing aesthetic
                medicine and surgery through scientific excellence, innovation,
                education, and global collaboration.
              </p>
              <p>
                Hosted by the Indian Society of Aesthetic Medicine (ISAM) in
                collaboration with UIME, the congress continues the scientific
                exchange of COSCON Dubai 2025 and COSCON India 2026.
              </p>
            </div>
          </div>
          <figure className="congress-archive-feature"><img src="/images/coscon-2026-community.webp" alt="Delegates at the ILAMED Alumni Meet powered by COSCON, from the official 2026 archive" width="1400" height="934" loading="lazy" /><figcaption><span>A community connected through COSCON. Photo from the official 2026 archive.</span><a href="https://www.cosconcongress.com/4th-congress-2026/" target="_blank" rel="noreferrer">View the congress archive<MoveUpRight size={16} /></a></figcaption></figure>
          <div className="about-details">
            <div>
              <span className="detail-value">25th</span>
              <span>World Congress edition</span>
            </div>
            <div>
              <span className="detail-value">3 days</span>
              <span>12 to 14 November 2027</span>
            </div>
            <div>
              <Globe2 className="detail-globe" strokeWidth={1} />
              <span>A global aesthetic community</span>
            </div>
            <div className="about-note">
              Physicians. Surgeons.
              <br />
              Researchers. Industry.
              <br />
              Ideas worth sharing.
            </div>
          </div>
                  </div>
        </section>
        <section
          className="fees-section"
          id="fees"
          aria-labelledby="fees-title"
        >
          <div className="container section">
            <div className="section-top">
              <h2 id="fees-title">Schedule of Fees</h2>
              <p>
                25th World Congress of
                <br />
                Aesthetic Medicine 2027
              </p>
            </div>
            <div className="fees-overview">
              <p className="fees-intro">
                Explore the official registration rates for the 25th World
                Congress of Aesthetic Medicine 2027, including conference
                registration, specialised hands-on workshops, masterclasses, and
                the grand Gala Dinner.
              </p>
              <figure className="workshop-photo">
                <img
                  src="/images/coscon-2026-workshop.webp"
                  alt="A live clinical demonstration from the COSCON 2026 archive"
                  width="1000"
                  height="667"
                  loading="lazy"
                />
                <figcaption>Practical learning from the official COSCON 2026 archive</figcaption>
              </figure>
            </div>
            <RegistrationPricing registrationUrl={congress.officialWebsite} />
            <div className="fees-actions">
              <div>
                <p>
                  View current fees and complete your registration on the
                  official COSCON website.
                </p>
                <span>
                  <ReceiptText size={17} aria-hidden="true" />
                  All fees are quoted in INR. Applicable GST is shown at
                  checkout.
                </span>
              </div>
              <a
                className="button"
                href={congress.officialWebsite}
                target="_blank"
                rel="noreferrer"
              >
                Register Now
              </a>
            </div>
            <a className="text-link fees-terms-link" href="#terms">
              Read the terms &amp; official declaration
            </a>
          </div>
        </section>
        <section className="section-band section-band-tint" id="faculty">
          <div className="faculty-section container section">
          <div className="faculty-title">
            <Globe2 size={52} strokeWidth={1} />
            <h2>
              Different perspectives.
              <br />A shared specialty.
            </h2>
          </div>
          <div className="faculty-copy">
            <p className="lead">
              Meet the people moving aesthetic medicine forward.
            </p>
            <p>
              The WCAM 2027 faculty and organizing committee will be announced
              here. Connect with the secretariat for speaking and scientific
              participation enquiries.
            </p>
            <button className="text-link" onClick={register}>
              Enquire about participation
              <MoveUpRight size={18} />
            </button>
          </div>
                  </div>
        </section>
        <section className="gallery-section" id="gallery">
          <div className="container section">
            <div className="section-top">
              <h2>The COSCON connection.</h2>
              <div className="gallery-controls">
                <button
                  aria-label="Previous congress photo"
                  onClick={() =>
                    setGalleryIndex(
                      (galleryIndex + gallery.length - 1) % gallery.length,
                    )
                  }
                >
                  <ChevronLeft />
                </button>
                <button
                  aria-label="Next congress photo"
                  onClick={() =>
                    setGalleryIndex((galleryIndex + 1) % gallery.length)
                  }
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            <figure className="gallery-figure">
              <img
                src={`/images/${currentPhoto.image}`}
                alt={currentPhoto.alt}
                width="1000"
                height="667"
                loading="lazy"
              />
              <figcaption>
                <div>
                  <h3>{currentPhoto.title}</h3>
                  <p>{currentPhoto.description}</p>
                </div>
                <a
                  href="https://www.youtube.com/@IndianSocietyofAesthetic"
                  target="_blank"
                  rel="noreferrer"
                  className="watch-link"
                >
                  <Play size={17} />
                  Watch congress highlights
                </a>
              </figcaption>
            </figure>
            <a className="text-link gallery-source-link" href={currentPhoto.source} target="_blank" rel="noreferrer">View this congress archive<MoveUpRight size={16} /></a>
            <div
              className="gallery-pagination"
              aria-label="Select congress photograph"
            >
              {gallery.map((photo, i) => (
                <button
                  key={photo.image}
                  className={i === galleryIndex ? "selected" : ""}
                  onClick={() => setGalleryIndex(i)}
                  aria-pressed={i === galleryIndex}
                >
                  <img src={`/images/${photo.image}`} alt="" width="180" height="120" loading="lazy" /><span>{photo.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="section-band section-band-tint" id="venue">
          <div className="venue-section container section">
          <div className="venue-photos">
            <div className="venue-image">
              <img
                src="/images/vivanta-hotel.jpg"
                alt="The angular facade and landscaped entrance of Vivanta New Delhi, Dwarka"
                width="900"
                height="960"
                loading="lazy"
              />
              <span>Vivanta New Delhi, Dwarka</span>
            </div>
            <a
              className="venue-photo-detail"
              href="https://www.vivantahotels.com/en-in/hotels/vivanta-new-delhi/gallery"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/images/vivanta-exterior.jpg"
                alt="Vivanta New Delhi hotel entrance with the Vivanta sign above its geometric windows"
                width="648"
                height="1152"
                loading="lazy"
              />
              <span>
                Discover the congress hotel
                <strong>
                  View the official hotel gallery
                  <MoveUpRight size={16} />
                </strong>
              </span>
            </a>
          </div>
          <div className="venue-copy">
            <h2>
              Meet us
              <br />
              in New Delhi.
            </h2>
            <p className="lead">
              A global conversation.
              <br />
              An unmistakably Indian welcome.
            </p>
            <div className="venue-address">
              <MapPin size={21} />
              <div>
                <strong>{congress.venue}</strong>
                <span>New Delhi, India</span>
              </div>
            </div>
            <p>
              {congress.dates}
              <br />
              Contact the secretariat for travel and accommodation information.
            </p>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=Vivanta+New+Delhi+Dwarka"
              target="_blank"
              rel="noreferrer"
            >
              Explore the location
              <MoveUpRight size={18} />
            </a>
          </div>
                  </div>
        </section>
        <section className="program-section" id="program">
          <div className="container section">
            <div className="section-top">
              <h2>
                The science.
                <br />
                The skills. The exchange.
              </h2>
              <p>
                A look at the scientific themes.
                <br />
                Detailed programme to be announced.
              </p>
            </div>
            <div className="program-layout">
              <div
                className="program-tabs"
                role="tablist"
                aria-label="Scientific themes"
                aria-orientation="vertical"
              >
                {programTracks.map((item, i) => (
                  <button
                    key={item.id}
                    id={`tab-${item.id}`}
                    role="tab"
                    aria-selected={i === activeTrack}
                    aria-controls="program-panel"
                    tabIndex={i === activeTrack ? 0 : -1}
                    onClick={() => setActiveTrack(i)}
                    onKeyDown={(event) => {
                      if (
                        ["ArrowDown", "ArrowUp", "Home", "End"].includes(
                          event.key,
                        )
                      ) {
                        event.preventDefault();
                        const next =
                          event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? programTracks.length - 1
                              : (i +
                                  (event.key === "ArrowDown" ? 1 : -1) +
                                  programTracks.length) %
                                programTracks.length;
                        setActiveTrack(next);
                        document
                          .getElementById(`tab-${programTracks[next].id}`)
                          ?.focus();
                      }
                    }}
                  >
                    <span className="program-tab-label"><ContentIcon icon={programmeIcons[item.id]} />{item.name}</span>
                    <ChevronRight className="program-tab-chevron" size={18} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div
                id="program-panel"
                className="program-panel"
                role="tabpanel"
                aria-labelledby={`tab-${track.id}`}
                tabIndex={0}
              >
                <div className="program-copy">
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                  <ul>
                    {track.topics.map((topic) => (
                      <li key={topic}>
                        <Plus size={17} />
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <span className="program-note">
                    Themes are indicative; sessions and faculty await
                    confirmation.
                  </span>
                </div>
                <figure className="program-photo">
                  <img
                    key={track.id}
                    src={programmeImages[track.id].src}
                    alt={programmeImages[track.id].alt}
                    width="1000"
                    height="667"
                    loading="lazy"
                  />
                  <figcaption>{programmeImages[track.id].caption}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>
        <ScientificPartners />
        <section className="section-band"
          id="terms"
          aria-labelledby="terms-title"
        >
          <div className="terms-section container section">
          <div className="terms-heading">
            <ShieldCheck className="terms-icon" size={34} strokeWidth={1.75} aria-hidden="true" />
            <h2 id="terms-title">
              Terms &amp; Conditions
              <br />
              and Official Declaration
            </h2>
            <p>
              Please review these policies before completing your registration.
            </p>
          </div>
          <ol className="registration-terms">
            {registrationTerms.map((term) => (
              <li key={term.title}>
                <h3>{term.title}</h3>
                <p>{term.text}</p>
              </li>
            ))}
          </ol>
                  </div>
        </section>
        <section className="section-band section-band-tint">
          <div className="faq-section container">
          <h2>Before you join us.</h2>
          <div className="faq-list">
            {[
              [
                "When and where is WCAM 2027?",
                "The congress takes place from 12 to 14 November 2027 at Vivanta New Delhi, Dwarka – By Taj, hosted by the Indian Society of Aesthetic Medicine (ISAM).",
              ],
              [
                "Who is the congress for?",
                "The congress welcomes dermatologists, aesthetic physicians, cosmetic surgeons, researchers, industry professionals and the wider aesthetic medicine community.",
              ],
              [
                "How do I register?",
                "Select Register Now in the Schedule of Fees section to visit the official COSCON website for registration and payment. Registration is confirmed only upon successful payment. The enquiry form on this website prepares an email to the secretariat.",
              ],
              [
                "Is the scientific program available?",
                "The detailed WCAM 2027 timetable, confirmed faculty and workshop arrangements will be added when announced. The themes on this page are an indicative preview.",
              ],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus className="faq-plus" size={20} />
                  <Minus className="faq-minus" size={20} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
                  </div>
        </section>
        <section className="registration-section" id="registration">
          <RegistrationBackground />
          <div className="container registration-inner">
            <div>
              <h2>
                25 years of excellence.
                <br />
                One global platform.
                <br />
                The future of aesthetic medicine.
              </h2>
              <p>
                <em>
                  We look forward to welcoming you to New Delhi for this
                  landmark international congress!
                </em>
              </p>
            </div>
            <a className="button" href="#fees">
              Register Now
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-top">
          <div>
            <CongressBrand footer />
            <p>
              25th World Congress
              <br />
              of Aesthetic Medicine
            </p>
          </div>
          <div className="footer-links">
            <a href="#about">About the congress</a>
            <a href="#program">Scientific Programme</a>
            <a href="#fees">Schedule of Fees</a>
            <a href="#terms">Terms &amp; Conditions</a>
            <a href="#venue">Venue &amp; travel</a>
            <a href={congress.officialWebsite} target="_blank" rel="noreferrer">
              COSCON website
            </a>
          </div>
          <div className="footer-contact">
            <a href={`mailto:${congress.email}`}>
              <Mail size={17} />
              {congress.email}
            </a>
            <a href="tel:+917669331123">
              <Phone size={17} />
              {congress.phone}
            </a>
            <a
              href="https://www.instagram.com/coscon.congress/"
              target="_blank"
              rel="noreferrer"
            >
              <Camera size={18} aria-hidden="true" />
              Follow COSCON on Instagram
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} COSCON Congress. Hosted by ISAM in
            collaboration with UIME.
          </span>
          <span>
            Header photograph and congress logo: supplied assets. Hotel photographs:{" "}
            <a
              href="https://www.vivantahotels.com/en-in/hotels/vivanta-new-delhi/gallery"
              target="_blank"
              rel="noreferrer"
            >
              Vivanta Hotels
            </a>
            . Congress photographs: COSCON.
          </span>
        </div>
      </footer>
      <dialog
        ref={dialogRef}
        className="registration-dialog"
        onCancel={() => setRegistrationOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDialog();
        }}
        aria-labelledby="registration-title"
      >
        <button
          className="dialog-close"
          aria-label="Close registration enquiry"
          onClick={closeDialog}
        >
          <X />
        </button>
        {draftReady ? (
          <div className="enquiry-ready">
            <Check size={38} />
            <h2 id="registration-title">Your enquiry is ready.</h2>
            <p>
              Open your email app to review and send it to the COSCON
              secretariat. Your details have not been submitted.
            </p>
            <a className="button" href={draftUrl}>
              Open email enquiry
            </a>
            <button className="text-link" onClick={() => setDraftReady(false)}>
              Edit your details
            </button>
          </div>
        ) : (
          <>
            <h2 id="registration-title">Be part of WCAM 2027.</h2>
            <p>Prepare an enquiry for the COSCON secretariat.</p>
            <form onSubmit={prepareEnquiry}>
              <label>
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder="Your full name"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={180}
                  placeholder="you@example.com"
                />
              </label>
              <div className="form-row">
                <label>
                  Qualification
                  <select name="qualification">
                    <option>MBBS</option>
                    <option>MD / MS</option>
                    <option>MDS / BDS</option>
                    <option>BAMS / BUMS / BHMS</option>
                    <option>Nursing</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  I am interested in
                  <select name="interest">
                    {interests.map((interest) => (
                      <option key={interest}>{interest}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Message (optional)
                <textarea
                  name="message"
                  rows={3}
                  maxLength={1500}
                  placeholder="Tell us how you would like to participate."
                />
              </label>
              {formError && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
              <p className="form-note">
                This prepares an email in your email app. Registration and
                payment are handled by the official COSCON team.{" "}
                <a href="#terms" onClick={closeDialog}>
                  Review the terms and official declaration.
                </a>
              </p>
              <button type="submit" className="button">
                Prepare my enquiry
              </button>
            </form>
          </>
        )}
      </dialog>
    </>
  );
}
