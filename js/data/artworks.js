// Agregador del catálogo completo de 65 obras comentadas (55 Obra PAU + 10 Obra emblemática)
// Enlaza automáticamente cada ficha académica con su registro visual verificado (créditos, licencia y ruta local)

import { ARTWORKS_PART_1 } from "./artworks_part1.js";
import { ARTWORKS_PART_2 } from "./artworks_part2.js";
import { VISUAL_REGISTRY } from "./visual_registry.js";

export const ARTWORKS = [...ARTWORKS_PART_1, ...ARTWORKS_PART_2].map((work) => {
  const vis = VISUAL_REGISTRY[work.id] || { status: "PENDIENTE", local_file: "", author: "—", date: "—", institution: "—", license: "—", url: "" };
  return {
    ...work,
    image: vis.status === "VALIDADA" && vis.local_file ? vis.local_file : null,
    visualStatus: vis.status,
    visualCredit: vis.status === "VALIDADA"
      ? `${vis.author} (${vis.date}). ${vis.license}.`
      : "Recurso visual histórico pendiente de selección manual (obra sujeta a derechos vigentes o sin copia libre ≥ 1000 px).",
    visualUrl: vis.url || "",
    visualResolution: vis.orig_size || "—"
  };
});
