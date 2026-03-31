

export const enhancements = [
   { label: "Remove BG", effect: "e-removedotbg" },
   // Drop shadow requires a transparent background, so chain background removal first
   { label: "Drop Shadow", effect: "e-removedotbg:e-dropshadow" },
   { label: "Retouch", effect: "e-retouch" },
   { label: "Upscale", effect: "e-upscale" },
];
