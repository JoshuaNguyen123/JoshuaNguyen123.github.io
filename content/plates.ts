/**
 * The photographs. The glacier-* files are Ansel Adams's pictures of Glacier
 * National Park, Montana, made for the U.S. Department of the Interior in the
 * early 1940s and held by the National Archives. They are in the public domain;
 * the credit is kept beside each one anyway. The summit and the mountain goats
 * are my own, converted to black and white to sit beside them. See
 * public/images/ATTRIBUTION.txt.
 */
export interface Plate {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const photoCredit = "Glacier National Park, Montana. Ansel Adams, early 1940s. U.S. National Archives.";
/** The line after the credit, for the two photographs that are mine. */
export const ownPhotoCredit = "The summit and the mountain goats are my own.";

export const coverPlate: Plate = {
  src: "/images/glacier-clouds.jpg",
  width: 2200,
  height: 1521,
  alt: "Cloud drifting between dark forested slopes and snow-streaked peaks in Glacier National Park",
};

/** My own photograph, behind the line over the homepage's writing spread. */
export const spreadPlate: Plate = {
  src: "/images/goats-moon.jpg",
  width: 2016,
  height: 1512,
  alt: "Mountain goats grazing on a rocky ridge under a half moon",
};

/** My own photograph, set full width under the note on the homepage. */
export const summitPlate: Plate = {
  src: "/images/summit-valley.jpg",
  width: 2576,
  height: 1340,
  alt: "Josh sitting on a rocky summit, seen from behind, looking out over a wide valley toward distant ranges",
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
