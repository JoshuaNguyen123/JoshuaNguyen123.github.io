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

/** The photograph each index page opens on. The pairing is editorial, not literal. */
export const indexPlates = {
  work: {
    src: "/images/glacier-peaks-cloud.jpg",
    width: 1300,
    height: 1020,
    alt: "A towering cloud above two snow-covered peaks, with dark conifers in the foreground",
  },
  writing: {
    src: "/images/glacier-lake-reflection.jpg",
    width: 1300,
    height: 971,
    alt: "A still mountain lake reflecting bright cloud, with low ridges on the far shore",
  },
  activity: {
    src: "/images/glacier-mountain-face.jpg",
    width: 1100,
    height: 883,
    alt: "The layered rock face of a mountain streaked with snow, under broken cloud",
  },
} satisfies Record<string, Plate>;
