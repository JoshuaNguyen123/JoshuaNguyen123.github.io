/**
 * The photographs. All are Ansel Adams's pictures of Glacier National Park,
 * Montana, made for the U.S. Department of the Interior in the early 1940s and
 * held by the National Archives. They are in the public domain; the credit is
 * kept beside each one anyway. See public/images/ATTRIBUTION.txt.
 */
export interface Plate {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const photoCredit = "Glacier National Park, Montana. Ansel Adams, early 1940s. U.S. National Archives.";

export const coverPlate: Plate = {
  src: "/images/glacier-clouds.jpg",
  width: 2200,
  height: 1521,
  alt: "Cloud drifting between dark forested slopes and snow-streaked peaks in Glacier National Park",
};

export const spreadPlate: Plate = {
  src: "/images/glacier-lake-evening.jpg",
  width: 1700,
  height: 1304,
  alt: "Evening over a long mountain lake, with dark ridges under heavy cloud",
};

/** One plate per project, keyed by slug. The pairing is editorial, not literal. */
export const projectPlates: Record<string, Plate> = {
  "research-agent-platform": {
    src: "/images/glacier-peaks-cloud.jpg",
    width: 1300,
    height: 1020,
    alt: "A towering cloud above two snow-covered peaks, with dark conifers in the foreground",
  },
  ladybug: {
    src: "/images/glacier-lake-reflection.jpg",
    width: 1300,
    height: 971,
    alt: "A still mountain lake reflecting bright cloud, with low ridges on the far shore",
  },
  "personal-ai-digest": {
    src: "/images/glacier-leaves.jpg",
    width: 1100,
    height: 961,
    alt: "Broad leaves and ferns photographed from directly above",
  },
  "teach-anything": {
    src: "/images/glacier-mountain-face.jpg",
    width: 1100,
    height: 883,
    alt: "The layered rock face of a mountain streaked with snow, under broken cloud",
  },
  "engineering-activity-portfolio": {
    src: "/images/glacier-peak-lake.jpg",
    width: 1300,
    height: 1003,
    alt: "A pyramid-shaped peak rising above a lake, its summit touching cloud",
  },
  "great-outdoors-intelligence": {
    src: "/images/glacier-lake-sky.jpg",
    width: 1300,
    height: 932,
    alt: "A wide lake mirroring a bright, clouded sky between dark shores",
  },
  "local-first-meeting-transcription": {
    src: "/images/glacier-ferns.jpg",
    width: 1100,
    height: 950,
    alt: "Fern fronds spread over a forest floor, seen from above",
  },
};
