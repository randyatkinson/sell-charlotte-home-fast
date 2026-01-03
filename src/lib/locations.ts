export type Location = {
  slug: string; // used in URL: /locations/[slug]
  city: string;
  state: string;
  primaryKeyword: string; // for SEO title/H1
  nearbyAreas?: string[];
};

export const LOCATIONS: Location[] = [
  {
    slug: "matthews-nc",
    city: "Matthews",
    state: "NC",
    primaryKeyword: "We Buy Houses in Matthews, NC",
    nearbyAreas: ["Mint Hill", "Stallings", "Indian Trail"],
  },
  {
    slug: "huntersville-nc",
    city: "Huntersville",
    state: "NC",
    primaryKeyword: "We Buy Houses in Huntersville, NC",
    nearbyAreas: ["Cornelius", "Davidson", "Mooresville"],
  },
  {
    slug: "concord-nc",
    city: "Concord",
    state: "NC",
    primaryKeyword: "We Buy Houses in Concord, NC",
    nearbyAreas: ["Kannapolis", "Harrisburg", "University City"],
  },
  {
    slug: "gastonia-nc",
    city: "Gastonia",
    state: "NC",
    primaryKeyword: "We Buy Houses in Gastonia, NC",
    nearbyAreas: ["Belmont", "Mount Holly", "Cramerton"],
  },
  {
    slug: "monroe-nc",
    city: "Monroe",
    state: "NC",
    primaryKeyword: "We Buy Houses in Monroe, NC",
    nearbyAreas: ["Indian Trail", "Weddington", "Waxhaw"],
  },
];
