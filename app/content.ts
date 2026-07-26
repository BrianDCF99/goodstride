export const benefits = [
  {
    title: "Room to really move",
    body: "A wide, low-entry treadmill with space for comfortable, natural strides.",
    tone: "sage",
    image: "/images/goodstride-every-dog.webp",
    alt: "A small beagle mix walking comfortably with a Goodstride handler nearby",
  },
  {
    title: "Patient by design",
    body: "Slow introductions. Gentle guidance. Their comfort sets the pace.",
    tone: "sun",
    image: "/images/goodstride-senior-care-v2.webp",
    alt: "A senior golden retriever enjoying water after a gentle movement session",
  },
  {
    title: "Right outside",
    body: "Consistent movement, whatever the weather or your schedule.",
    tone: "coral",
    image: "/images/goodstride-doorstep.webp",
    alt: "A medium-sized dog walking up a safe ramp into the Goodstride van",
  },
] as const;

export const immediateBenefits = [
  "Less boredom-driven mischief",
  "Less chewing and property damage",
  "Easier settling after busy days",
  "A calmer, happier dog",
] as const;

export const researchFindings = [
  {
    source: "Journal of Applied Physiology · 1978",
    title: "Repeated treadmill work creates measurable conditioning.",
    body: "After 10–12 weeks of land-treadmill training, dogs showed a lower maximal heart rate during a standardized exercise test and higher skeletal-muscle oxidative enzyme activity.",
    href: "https://pubmed.ncbi.nlm.nih.gov/215585/",
  },
  {
    source: "Dog Aging Project · 2023",
    title: "Regular activity is linked with healthier aging.",
    body: "Among 11,574 older companion dogs, higher physical activity was associated with lower cognitive-dysfunction scores.",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9886770/",
  },
  {
    source: "Urban welfare study · 2026",
    title: "Access to movement matters in dense neighbourhoods.",
    body: "Observations of 247 dogs in Brussels found greater behavioural variety and more positive behaviours in off-leash zones than in on-leash controls.",
    href: "https://doi.org/10.1080/10888705.2026.2695225",
  },
] as const;
