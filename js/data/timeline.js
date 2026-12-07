// Datos estructurados para la línea del tiempo interactiva (3 capas sincronizadas)
// Capa 1: 14 periodos con arco cronológico y portada representativa
// Capa 2: 22 hitos históricos y culturales de referencia contextual
// Capa 3: ordenación cronológica exacta (año numérico y siglo) de las 66 obras del catálogo

export const TIMELINE_ERAS = [
  { id: "antiguedad", label: "Antigüedad", startPeriod: "griego" },
  { id: "edad-media", label: "Edad Media", startPeriod: "paleocristiano-bizantino" },
  { id: "renacimiento", label: "Renacimiento", startPeriod: "quattrocento" },
  { id: "barroco", label: "Barroco", startPeriod: "barroco" },
  { id: "siglos-xviii-xix", label: "Siglos XVIII y XIX", startPeriod: "neoclasicismo-goya" },
  { id: "siglos-xx-xxi", label: "Siglos XX y XXI", startPeriod: "vanguardias-moderna" }
];

export const PERIOD_TIMELINE_META = {
  "griego": {
    num: "01",
    shortArc: "c. 15 000 – I a. C.",
    centuryGroup: "Antigüedad",
    startYear: -15000,
    endYear: -31,
    bannerImage: "assets/obras/partenon.jpg",
    bannerCaption: "Partenón de Atenas (Ictino, Calícrates y Fidias, 447–432 a. C.) · Acrópolis de Atenas."
  },
  "romano": {
    num: "02",
    shortArc: "Siglos III a. C. – V d. C.",
    centuryGroup: "Antigüedad",
    startYear: -250,
    endYear: 476,
    bannerImage: "assets/obras/coliseo.jpg",
    bannerCaption: "Anfiteatro Flavio o Coliseo (72–80 d. C.) · Roma."
  },
  "paleocristiano-bizantino": {
    num: "03",
    shortArc: "Siglos III – XV",
    centuryGroup: "Edad Media",
    startYear: 313,
    endYear: 1453,
    bannerImage: "assets/obras/santa_sofia.jpg",
    bannerCaption: "Basílica de Santa Sofía (Antemio de Tralles e Isidoro de Mileto, 532–537) · Estambul."
  },
  "prerromanico": {
    num: "04",
    shortArc: "Siglos V – X",
    centuryGroup: "Edad Media",
    startYear: 500,
    endYear: 1000,
    bannerImage: "assets/obras/santa_maria_naranco.jpg",
    bannerCaption: "Santa María del Naranco (842–848, periodo ramirense) · Oviedo."
  },
  "islamico-mudejar": {
    num: "05",
    shortArc: "Siglos VIII – XV",
    centuryGroup: "Edad Media",
    startYear: 711,
    endYear: 1492,
    bannerImage: "assets/obras/mezquita_cordoba.jpg",
    bannerCaption: "Sala hipóstila de la Mezquita de Córdoba (786–987) · Córdoba."
  },
  "romanico": {
    num: "06",
    shortArc: "Siglos XI – XII",
    centuryGroup: "Edad Media",
    startYear: 1000,
    endYear: 1200,
    bannerImage: "assets/obras/san_clemente_tahull.jpg",
    bannerCaption: "Pantocrátor del ábside de San Clemente de Tahüll (Maestro de Tahüll, 1123) · MNAC, Barcelona."
  },
  "gotico": {
    num: "07",
    shortArc: "Siglos XII – XV",
    centuryGroup: "Edad Media",
    startYear: 1140,
    endYear: 1500,
    bannerImage: "assets/obras/catedral_amiens.jpg",
    bannerCaption: "Catedral de Notre-Dame de Amiens (desde 1220) · Francia."
  },
  "quattrocento": {
    num: "08",
    shortArc: "Siglo XV",
    centuryGroup: "Siglos XV–XVI",
    startYear: 1401,
    endYear: 1500,
    bannerImage: "assets/obras/nacimiento_venus.jpg",
    bannerCaption: "El nacimiento de Venus (Sandro Botticelli, c. 1485) · Galería Uffizi, Florencia."
  },
  "cinquecento": {
    num: "09",
    shortArc: "Siglo XVI",
    centuryGroup: "Siglos XV–XVI",
    startYear: 1500,
    endYear: 1600,
    bannerImage: "assets/obras/escuela_atenas.jpg",
    bannerCaption: "La Escuela de Atenas (Rafael Sanzio, 1509–1511) · Estancias Vaticanas, Roma."
  },
  "barroco": {
    num: "10",
    shortArc: "Siglos XVII – XVIII",
    centuryGroup: "Siglos XVII–XVIII",
    startYear: 1600,
    endYear: 1760,
    bannerImage: "assets/obras/plaza_san_pedro.jpg",
    bannerCaption: "Plaza de San Pedro del Vaticano (Gian Lorenzo Bernini, 1656–1667) · Ciudad del Vaticano."
  },
  "neoclasicismo-goya": {
    num: "11",
    shortArc: "c. 1750 – 1830",
    centuryGroup: "Siglos XVIII–XIX",
    startYear: 1750,
    endYear: 1830,
    bannerImage: "assets/obras/fusilamientos_3_mayo.jpg",
    bannerCaption: "El 3 de mayo de 1808 en Madrid (Francisco de Goya, 1814) · Museo Nacional del Prado, Madrid."
  },
  "romanticismo-realismo": {
    num: "12",
    shortArc: "Siglo XIX",
    centuryGroup: "Siglos XVIII–XIX",
    startYear: 1815,
    endYear: 1900,
    bannerImage: "assets/obras/taller_pintor.jpg",
    bannerCaption: "El taller del pintor (Gustave Courbet, 1855) · Museo de Orsay, París."
  },
  "impresionismo-postimpresionismo": {
    num: "13",
    shortArc: "c. 1870 – 1905",
    centuryGroup: "Siglos XVIII–XIX",
    startYear: 1870,
    endYear: 1906,
    bannerImage: "assets/obras/noche_estrellada.jpg",
    bannerCaption: "La noche estrellada (Vincent van Gogh, 1889) · MoMA, Nueva York."
  },
  "vanguardias-moderna": {
    num: "14",
    shortArc: "Siglos XX – XXI",
    centuryGroup: "Siglos XX–XXI",
    startYear: 1905,
    endYear: 2025,
    bannerImage: "assets/obras/guernica.jpg",
    bannerCaption: "Guernica (Pablo Picasso, 1937) · Museo Nacional Centro de Arte Reina Sofía, Madrid."
  }
};

export const HISTORICAL_MILESTONES = [
  { id: "m1", year: -480, yearLabel: "480–449 a. C.", title: "Guerras Médicas y Siglo de Pericles", periodId: "griego", note: "Atenas lidera la Liga de Delos e impulsa la reconstrucción monumental de la Acrópolis." },
  { id: "m2", year: -323, yearLabel: "323 a. C.", title: "Muerte de Alejandro Magno e inicio del helenismo", periodId: "griego", note: "Expansión de las monarquías helenísticas, el urbanismo escenográfico y el pathos escultórico." },
  { id: "m3", year: -27, yearLabel: "27 a. C.", title: "Inicio del Principado de Augusto y Pax Romana", periodId: "romano", note: "Consolidación del Imperio romano y auge de la romanización urbana en Hispania (Carthago Nova)." },
  { id: "m4", year: 313, yearLabel: "313 d. C.", title: "Edicto de Milán (Constantino)", periodId: "paleocristiano-bizantino", note: "Libertad de culto cristiano y nacimiento de la arquitectura basilical pública monumental." },
  { id: "m5", year: 476, yearLabel: "476", title: "Caída del Imperio romano de Occidente", periodId: "prerromanico", note: "Fragmentación en reinos germánicos y gestación de los focos prerrománicos europeos." },
  { id: "m6", year: 527, yearLabel: "527–565", title: "Reinado de Justiniano I en Bizancio", periodId: "paleocristiano-bizantino", note: "Primera Edad de Oro bizantina: Santa Sofía de Constantinopla y mosaicos de Rávena." },
  { id: "m7", year: 711, yearLabel: "711", title: "Inicio de al-Ándalus en la península ibérica", periodId: "islamico-mudejar", note: "Ocho siglos de civilización andalusí desde el Califato de Córdoba hasta la Granada nazarí." },
  { id: "m8", year: 842, yearLabel: "842–850", title: "Reinado de Ramiro I en Asturias", periodId: "prerromanico", note: "Apogeo ramirense del monte Naranco: bóveda de cañón con arcos fajones y contrafuertes." },
  { id: "m9", year: 929, yearLabel: "929", title: "Proclamación del Califato de Córdoba", periodId: "islamico-mudejar", note: "Esplendor cultural y arquitectónico con Medina Azahara y las ampliaciones de la Mezquita." },
  { id: "m10", year: 1000, yearLabel: "Año 1000", title: "Auge de Cluny y del Camino de Santiago", periodId: "romanico", note: "Expansión del primer estilo internacional europeo a través de monasterios y peregrinaciones." },
  { id: "m11", year: 1140, yearLabel: "c. 1140", title: "Cabecera de Saint-Denis y abad Suger", periodId: "gotico", note: "Nacimiento del sistema gótico y la teología de la luz en el renacimiento urbano bajomedieval." },
  { id: "m12", year: 1401, yearLabel: "1401", title: "Concurso de las puertas del Baptisterio de Florencia", periodId: "quattrocento", note: "Arranque simbólico del Quattrocento humanista y del mecenazgo burgués florentino." },
  { id: "m13", year: 1453, yearLabel: "1453", title: "Caída de Constantinopla e imprenta de Gutenberg", periodId: "quattrocento", note: "Difusión de textos clásicos griegos en Italia y circulación impresa de tratados y grabados." },
  { id: "m14", year: 1527, yearLabel: "1527", title: "Saco de Roma y crisis espiritual del Cinquecento", periodId: "cinquecento", note: "Quiebra del equilibrio clásico humanista y eclosión del dramatismo manierista." },
  { id: "m15", year: 1545, yearLabel: "1545–1563", title: "Concilio de Trento y Contrarreforma", periodId: "barroco", note: "La Iglesia católica impulsa un arte persuasivo, teatral y emotivo que define el Barroco." },
  { id: "m16", year: 1738, yearLabel: "1738–1748", title: "Excavaciones de Herculano y Pompeya", periodId: "neoclasicismo-goya", note: "Impulso arqueológico decisivo de la Ilustración y nacimiento del Neoclasicismo." },
  { id: "m17", year: 1789, yearLabel: "1789", title: "Revolución francesa", periodId: "neoclasicismo-goya", note: "Fin del Antiguo Régimen, arte cívico de David y convulsión europea reflejada por Goya." },
  { id: "m18", year: 1839, yearLabel: "1839–1851", title: "Revolución industrial, fotografía y Crystal Palace", periodId: "romanticismo-realismo", note: "Daguerrotipo, arquitectura del hierro y auge del Realismo tras las revoluciones de 1848." },
  { id: "m19", year: 1874, yearLabel: "1874", title: "Primera exposición impresionista en París", periodId: "impresionismo-postimpresionismo", note: "Ruptura definitiva con el Salón oficial y primacía de la luz efímera al aire libre." },
  { id: "m20", year: 1907, yearLabel: "1905–1917", title: "Eclosión de las vanguardias históricas", periodId: "vanguardias-moderna", note: "Fauvismo, Expresionismo, Cubismo, Abstracción y ready-made transforman el arte moderno." },
  { id: "m21", year: 1919, yearLabel: "1919–1937", title: "Bauhaus, Movimiento Moderno y Guerra Civil española", periodId: "vanguardias-moderna", note: "Consolidación del Racionalismo, el Organicismo y el compromiso político del Guernica." },
  { id: "m22", year: 1945, yearLabel: "1945–actualidad", title: "Nueva York posguerra, sociedad de masas y arte expandido", periodId: "vanguardias-moderna", note: "Del Expresionismo abstracto y el Pop Art al Land Art, el videoarte, la performance y el urbanismo ecológico." }
];

// Año numérico de ordenación y etiqueta de siglo para las 66 obras catalogadas
export const ARTWORK_CHRONO_MAP = {
  altamira: { year: -14000, yearShort: "c. 15 000 a. C.", century: "Prehistoria" },
  doriforo: { year: -445, yearShort: "c. 450 a. C.", century: "Siglo V a. C." },
  partenon: { year: -438, yearShort: "447–432 a. C.", century: "Siglo V a. C." },
  erecteion: { year: -415, yearShort: "421–406 a. C.", century: "Siglo V a. C." },
  laocoonte: { year: -100, yearShort: "Siglos II–I a. C.", century: "Siglos II–I a. C." },
  augusto_prima_porta: { year: -20, yearShort: "c. 20 a. C.", century: "Siglo I a. C." },
  teatro_cartagena: { year: -3, yearShort: "c. 5–1 a. C.", century: "Siglo I a. C." },
  coliseo: { year: 80, yearShort: "72–80 d. C.", century: "Siglo I" },
  acueducto_segovia: { year: 105, yearShort: "Fin s. I – s. II", century: "Siglo II" },
  columna_trajano: { year: 113, yearShort: "113 d. C.", century: "Siglo II" },
  panteon: { year: 125, yearShort: "118–125 d. C.", century: "Siglo II" },
  santa_sofia: { year: 537, yearShort: "532–537", century: "Siglo VI" },
  san_vital_ravena: { year: 547, yearShort: "526–547", century: "Siglo VI" },
  mezquita_cordoba_planta: { year: 786, yearShort: "786–987", century: "Siglos VIII–X" },
  mezquita_cordoba: { year: 786, yearShort: "786–987", century: "Siglos VIII–X" },
  santa_maria_naranco: { year: 848, yearShort: "842–848", century: "Siglo IX" },
  san_clemente_tahull: { year: 1123, yearShort: "1123", century: "Siglo XII" },
  flautista_santa_clara: { year: 1160, yearShort: "Siglo XII", century: "Siglo XII" },
  catedral_amiens: { year: 1220, yearShort: "1220–1269", century: "Siglo XIII" },
  puerta_sarmental: { year: 1235, yearShort: "c. 1230–1240", century: "Siglo XIII" },
  patio_leones: { year: 1380, yearShort: "c. 1370–1390", century: "Siglo XIV" },
  cupula_florencia: { year: 1420, yearShort: "1420–1436", century: "Siglo XV" },
  tributo_moneda: { year: 1425, yearShort: "c. 1425–1427", century: "Siglo XV" },
  david_donatello: { year: 1440, yearShort: "c. 1440", century: "Siglo XV" },
  nacimiento_venus: { year: 1485, yearShort: "c. 1485", century: "Siglo XV" },
  ultima_cena: { year: 1498, yearShort: "1495–1498", century: "Siglo XV" },
  david_miguel_angel: { year: 1504, yearShort: "1501–1504", century: "Siglo XVI" },
  escuela_atenas: { year: 1511, yearShort: "1509–1511", century: "Siglo XVI" },
  juicio_final: { year: 1541, yearShort: "1536–1541", century: "Siglo XVI" },
  isabel_valois_anguissola: { year: 1563, yearShort: "1561–1565", century: "Siglo XVI" },
  triunfo_baco_ariadna: { year: 1599, yearShort: "1597–1601", century: "Siglo XVII" },
  vocacion_san_mateo: { year: 1600, yearShort: "1599–1600", century: "Siglo XVII" },
  david_bernini: { year: 1624, yearShort: "1623–1624", century: "Siglo XVII" },
  san_carlo_quattro_fontane: { year: 1638, yearShort: "1638–1667", century: "Siglo XVII" },
  autorretrato_gentileschi: { year: 1639, yearShort: "c. 1638–1639", century: "Siglo XVII" },
  ronda_noche: { year: 1642, yearShort: "1642", century: "Siglo XVII" },
  extasis_santa_teresa: { year: 1652, yearShort: "1647–1652", century: "Siglo XVII" },
  las_meninas: { year: 1656, yearShort: "1656", century: "Siglo XVII" },
  plaza_san_pedro: { year: 1656, yearShort: "1656–1667", century: "Siglo XVII" },
  las_hilanderas: { year: 1657, yearShort: "c. 1657", century: "Siglo XVII" },
  imafronte_murcia: { year: 1754, yearShort: "1737–1754", century: "Siglo XVIII" },
  oracion_huerto_salzillo: { year: 1754, yearShort: "1754", century: "Siglo XVIII" },
  juramento_horacios: { year: 1784, yearShort: "1784", century: "Siglo XVIII" },
  familia_carlos_iv: { year: 1800, yearShort: "1800", century: "Siglo XIX" },
  fusilamientos_3_mayo: { year: 1814, yearShort: "1814", century: "Siglo XIX" },
  caminante_mar_nubes: { year: 1818, yearShort: "c. 1818", century: "Siglo XIX" },
  taller_pintor: { year: 1855, yearShort: "1855", century: "Siglo XIX" },
  impresion_sol_naciente: { year: 1872, yearShort: "1872", century: "Siglo XIX" },
  nino_gato_cassatt: { year: 1880, yearShort: "c. 1880–1882", century: "Siglo XIX" },
  noche_estrellada: { year: 1889, yearShort: "1889", century: "Siglo XIX" },
  torre_eiffel: { year: 1889, yearShort: "1889", century: "Siglo XIX" },
  el_grito: { year: 1893, yearShort: "1893", century: "Siglo XIX" },
  manzanas_naranjas_cezanne: { year: 1899, yearShort: "c. 1899", century: "Siglo XIX" },
  joven_mandolina: { year: 1910, yearShort: "1910", century: "Siglo XX" },
  mesa_musico_gris: { year: 1914, yearShort: "1914", century: "Siglo XX" },
  la_fuente_duchamp: { year: 1917, yearShort: "1917", century: "Siglo XX" },
  pabellon_barcelona: { year: 1929, yearShort: "1929", century: "Siglo XX" },
  casa_cascada: { year: 1936, yearShort: "1936–1939", century: "Siglo XX" },
  guernica: { year: 1937, yearShort: "1937", century: "Siglo XX" },
  dos_fridas: { year: 1939, yearShort: "1939", century: "Siglo XX" },
  composicion_1_pollock: { year: 1948, yearShort: "1948", century: "Siglo XX" },
  marilyn_warhol: { year: 1962, yearShort: "1962", century: "Siglo XX" },
  spiral_jetty: { year: 1970, yearShort: "1970", century: "Siglo XX" },
  the_crossing_viola: { year: 1996, yearShort: "1996", century: "Siglo XX" },
  high_line: { year: 2009, yearShort: "2009–2014", century: "Siglo XXI" },
  artista_presente: { year: 2010, yearShort: "2010", century: "Siglo XXI" }
};
