// Agregador del catálogo completo de 66 obras comentadas (56 Obra PAU + 10 Obra destacada)
// Enlaza automáticamente cada ficha académica con su registro visual verificado (créditos, licencia y ruta local)

import { ARTWORKS_PART_1 } from "./artworks_part1.js";
import { ARTWORKS_PART_2 } from "./artworks_part2.js";
import { VISUAL_REGISTRY } from "./visual_registry.js";

export const ARTWORKS = [...ARTWORKS_PART_1, ...ARTWORKS_PART_2].map((work) => {
  const vis = VISUAL_REGISTRY[work.id] || {};
  const imgPath = vis.image || vis.local_file || null;
  return {
    ...work,
    image: imgPath,
    visualStatus: vis.status || (imgPath ? "VALIDADA" : "PENDIENTE"),
    visualCredit: vis.credit || "Archivo visual PAU Región de Murcia.",
    visualUrl: vis.url || "",
    visualResolution: vis.orig_size || "—"
  };
});
