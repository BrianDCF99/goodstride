export const cities = [
  "New York City",
  "Los Angeles",
  "Chicago",
  "Toronto",
  "Vancouver",
  "Seattle",
  "San Francisco",
  "Boston",
  "Austin",
  "Another city",
] as const;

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
    image: "/images/goodstride-senior-care.webp",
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

export const steps = [
  ["We roll up", "A calm, climate-controlled space arrives close to home."],
  ["They ease in", "Every first visit starts with sniffing, treats, and trust."],
  ["Happy exhale", "A guided walk, a cool-down, then back to their person."],
] as const;
