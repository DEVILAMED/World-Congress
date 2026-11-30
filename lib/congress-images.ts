// Official COSCON archive media. Source URLs and archive metadata are recorded
// in public/images/COSCON-ARCHIVE-SOURCES.json. These are past-event photos.
export const programmeImages: Record<string, { src: string; alt: string; caption: string }> = {
  clinical: {
    src: "/images/coscon-2026-discussion.webp",
    alt: "A speaker discussing clinical practice with delegates in the COSCON 2026 archive",
    caption: "Clinical discussion from the COSCON 2026 archive",
  },
  innovation: {
    src: "/images/coscon-2026-exhibition.webp",
    alt: "Delegates speaking with an exhibitor at a product display in the COSCON 2026 archive",
    caption: "Industry exchange from the COSCON 2026 archive",
  },
  workshops: {
    src: "/images/coscon-2026-workshop.webp",
    alt: "Medical professionals observing a live clinical demonstration in the COSCON 2026 archive",
    caption: "Practical learning from the COSCON 2026 archive",
  },
};

export const feeCategories = [
  { title: "Conference Registration", image: "/images/coscon-2025-registration-card.webp", alt: "Delegates checking in and collecting badges at COSCON Dubai 2025", position: "center bottom" },
  { title: "Hands-on Workshops", image: "/images/coscon-2026-workshop.webp", alt: "Delegates observing a practical demonstration in the COSCON 2026 archive", position: "center" },
  { title: "Masterclasses", image: "/images/coscon-2026-masterclass.webp", alt: "A speaker leading a classroom teaching session in the COSCON 2026 archive", position: "center" },
  { title: "Gala Dinner", image: "/images/coscon-2025-dinner-card.webp", alt: "Delegates sharing a buffet meal at COSCON Dubai 2025", position: "center top" },
];

export const gallery = [
  { image: "coscon-2026-community.webp", title: "From the COSCON 2026 archive", label: "2026 community", description: "Delegates together at the ILAMED alumni meet, powered by COSCON.", alt: "Delegates posing in front of the ILAMED Alumni Meet banner, powered by COSCON", source: "https://www.cosconcongress.com/4th-congress-2026/" },
  { image: "coscon-2026-workshop.webp", title: "Learning together in 2026", label: "2026 workshops", description: "A practical demonstration from the official COSCON archive.", alt: "Delegates observing a clinical teaching demonstration from the 2026 COSCON archive", source: "https://www.cosconcongress.com/4th-congress-2026/" },
  { image: "congress-2025.jpg", title: "COSCON Dubai 2025", label: "Dubai 2025", description: "A global community, on one stage.", alt: "COSCON Dubai 2025 participants receiving certificates on stage", source: "https://www.cosconcongress.com/3rd-congress-2025/" },
  { image: "congress-2024.jpg", title: "COSCON 2024", label: "Congress 2024", description: "Conversations that continue beyond the congress.", alt: "Participants gathered at COSCON 2024", source: "https://www.cosconcongress.com/2nd-congress-2024/" },
  { image: "coscon-2023-ceremony.webp", title: "First Congress 2023", label: "Congress 2023", description: "A ceremony from the first congress, as featured in COSCON's gallery.", alt: "Congress participants lighting a ceremonial lamp on stage at the first congress in 2023", source: "https://www.cosconcongress.com/1st-congress-2023/" },
  { image: "congress-2023.jpg", title: "Pre-congress 2023", label: "Pre-congress", description: "Where shared learning begins.", alt: "Participants at the COSCON pre-congress event in 2023", source: "https://www.cosconcongress.com/pre-congress-2023/" },
];
