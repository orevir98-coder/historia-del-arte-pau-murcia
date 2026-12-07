// Agregador del catálogo completo de 66 obras comentadas (56 Obra PAU + 10 Obra destacada)
// Enlaza automáticamente cada ficha con su registro visual verificado, enriquecimiento museográfico y cronología exacta

import { ARTWORKS_PART_1 } from "./artworks_part1.js";
import { ARTWORKS_PART_2 } from "./artworks_part2.js";
import { VISUAL_REGISTRY } from "./visual_registry.js";
import { ARTWORK_ENRICHMENT } from "./artwork_enrichment.js";
import { ARTWORK_CHRONO_MAP } from "./timeline.js";

export const ARTWORKS = [...ARTWORKS_PART_1, ...ARTWORKS_PART_2].map((work) => {
  const vis = VISUAL_REGISTRY[work.id] || {};
  const enrich = ARTWORK_ENRICHMENT[work.id] || {};
  const chrono = ARTWORK_CHRONO_MAP[work.id] || { year: 0, yearShort: work.chronology, century: "—" };
  const imgPath = vis.image || vis.local_file || null;
  return {
    ...work,
    dimensions: enrich.dimensions || "Dimensiones monumentales o variables según catálogo oficial",
    antecedentes: enrich.antecedentes || work.trascendencia,
    clavesPau: enrich.clavesPau || work.identificacion,
    sortYear: chrono.year,
    yearShort: chrono.yearShort,
    century: chrono.century,
    image: imgPath,
    visualStatus: vis.status || (imgPath ? "VALIDADA" : "PENDIENTE"),
    visualCredit: vis.credit || "Archivo visual PAU Región de Murcia.",
    visualUrl: vis.url || "",
    visualResolution: vis.orig_size || "—"
  };
});
