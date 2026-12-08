// TODO: replace with real founders / authors (name, photo, credentials, LinkedIn).
export interface Author { slug: string; name: string; role: string; bio: string; credentials: string[]; sameAs: string[]; image?: string }

export const authors: Author[] = [
  {
    slug: "founder",
    name: "Founder Name",
    role: "Co-founder & CEO",
    bio: "Placeholder bio. Add the founder's real background here: prior business exit, years in dealership and medspa marketing, and what led to starting AISEO.",
    credentials: ["TODO: prior exit", "TODO: years in automotive & aesthetics marketing"],
    sameAs: [],
  },
  {
    slug: "head-of-strategy",
    name: "Strategist Name",
    role: "Head of AI Search Strategy",
    bio: "Placeholder bio. Add real experience in SEO, local search and generative engine optimization.",
    credentials: ["TODO: credentials"],
    sameAs: [],
  },
];

export const getAuthor = (slug: string) => authors.find((a) => a.slug === slug);
