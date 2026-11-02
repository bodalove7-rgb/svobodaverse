export type FamilyLocation = {
  id: "boda" | "mom" | "brother" | "uncle";
  name: string;
  initials: string;
  note: string;
  color: string;
  region: string;
  detail: string;
  focus: "phoenix" | "rim";
  latitude: number;
  longitude: number;
  markerX: number;
  markerY: number;
  sampleWeather: {
    condition: string;
    temperature: number;
    detail: string;
  };
  localSources: Array<{
    label: string;
    href: string;
    kind: "weather" | "news" | "forest";
  }>;
};

export const familyLocations: FamilyLocation[] = [
  {
    id: "boda",
    name: "Boda",
    initials: "BO",
    note: "Field studio",
    color: "#539BFF",
    region: "Phoenix metro",
    detail: "General area not set",
    focus: "phoenix",
    latitude: 33.4484,
    longitude: -112.074,
    markerX: 21,
    markerY: 45,
    sampleWeather: {
      condition: "Clear sky preview",
      temperature: 102,
      detail: "Sample only - live Google weather is ready to connect",
    },
    localSources: [
      { label: "NWS Phoenix", href: "https://www.weather.gov/psr/", kind: "weather" },
      { label: "Phoenix Newsroom", href: "https://www.phoenix.gov/newsroom.html", kind: "news" },
    ],
  },
  {
    id: "mom",
    name: "Bonnie",
    initials: "BN",
    note: "Reading room",
    color: "#F6CA4D",
    region: "Phoenix metro",
    detail: "General area not set",
    focus: "phoenix",
    latitude: 33.4484,
    longitude: -112.074,
    markerX: 25,
    markerY: 49,
    sampleWeather: {
      condition: "Clear sky preview",
      temperature: 102,
      detail: "Sample only - each person can later choose a broad area",
    },
    localSources: [
      { label: "NWS Phoenix", href: "https://www.weather.gov/psr/", kind: "weather" },
      { label: "Phoenix Newsroom", href: "https://www.phoenix.gov/newsroom.html", kind: "news" },
    ],
  },
  {
    id: "brother",
    name: "Mark",
    initials: "MK",
    note: "Music room",
    color: "#FF6E9C",
    region: "Phoenix metro",
    detail: "General area not set",
    focus: "phoenix",
    latitude: 33.4484,
    longitude: -112.074,
    markerX: 29,
    markerY: 45,
    sampleWeather: {
      condition: "Clear sky preview",
      temperature: 102,
      detail: "Sample only - no home address is stored or shown",
    },
    localSources: [
      { label: "NWS Phoenix", href: "https://www.weather.gov/psr/", kind: "weather" },
      { label: "Phoenix Newsroom", href: "https://www.phoenix.gov/newsroom.html", kind: "news" },
    ],
  },
  {
    id: "uncle",
    name: "Tom",
    initials: "TM",
    note: "Entomology room",
    color: "#38D9A4",
    region: "Young-Payson Rim Country",
    detail: "Approximate regional view",
    focus: "rim",
    latitude: 34.1014,
    longitude: -110.9635,
    markerX: 25,
    markerY: 38,
    sampleWeather: {
      condition: "High-country preview",
      temperature: 76,
      detail: "Sample only - live weather and public alerts connect next",
    },
    localSources: [
      { label: "NWS Phoenix", href: "https://www.weather.gov/psr/", kind: "weather" },
      { label: "Tonto Forest News", href: "https://www.fs.usda.gov/detail/tonto/news-events/?cid=FSEPRD1142022", kind: "forest" },
    ],
  },
];

export function getFamilyLocation(id: string | null | undefined) {
  return familyLocations.find((member) => member.id === id) ?? familyLocations[0];
}
