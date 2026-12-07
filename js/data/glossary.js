// Glosario técnico ilustrado basado en el vocabulario oficial PAU Región de Murcia
// Los 60 términos incluyen fotografías reales verificadas (sin dibujos SVG)

import { GLOSSARY_MEDIA } from "./glossary_media.js";

const RAW_GLOSSARY_TERMS = [
  // --- Arquitectura ---
  {
    term: "Ábside",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Cabecera semicircular o poligonal que remata el testero de la nave principal de una iglesia, cubierta habitualmente por una bóveda de cuarto de esfera o cascarón.",
    example: "Ábside central de San Clemente de Tahüll (siglo XII).",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M25,22 L110,22 A23,23 0 0 1 110,68 L25,68 Z" fill="#FFFFFF" stroke="#111315" stroke-width="1.6"/><path d="M110,22 A23,23 0 0 1 110,68 Z" fill="rgba(27,59,90,0.16)" stroke="#1B3B5A" stroke-width="1.8"/><text x="115" y="49" font-size="9.5" fill="#1B3B5A" font-weight="600">Ábside</text></svg>`
  },
  {
    term: "Alfiz",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Moldura o marco rectangular que encuadra y envuelve la rosca exterior de un arco, muy característico de la arquitectura hispanomusulmana.",
    example: "Portada del mihrab de la Mezquita de Córdoba.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><rect x="48" y="14" width="84" height="66" fill="none" stroke="#1B3B5A" stroke-width="2.2"/><path d="M64,80 L64,54 A26,26 0 1 1 116,54 L116,80" fill="none" stroke="#111315" stroke-width="1.6"/><text x="137" y="24" font-size="9" fill="#1B3B5A" font-weight="600">Alfiz</text></svg>`
  },
  {
    term: "Almohadillado",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Paramento constituido por sillares cuyas juntas o uniones aparecen rehundidas o biseladas, haciendo que cada bloque destaque en relieve.",
    example: "Palacio Medici-Riccardi (Florencia) y arquitectura civil del Quattrocento.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><g fill="#FFFFFF" stroke="#111315" stroke-width="1.4"><rect x="20" y="16" width="44" height="24" rx="2"/><rect x="68" y="16" width="44" height="24" rx="2"/><rect x="116" y="16" width="44" height="24" rx="2"/><rect x="42" y="44" width="46" height="24" rx="2"/><rect x="92" y="44" width="46" height="24" rx="2"/></g></svg>`
  },
  {
    term: "Arco apuntado (u ojival)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco compuesto por dos segmentos de curva que se cortan formando un ángulo o vértice en la clave, elemento estructural definitorio de la arquitectura gótica por dirigir los empujes más verticalmente.",
    example: "Arquerías y bóvedas de la Catedral de Amiens.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M52,82 L52,52 Q56,22 90,12 Q124,22 128,52 L128,82" fill="none" stroke="#1B3B5A" stroke-width="2.4"/><circle cx="90" cy="12" r="2.5" fill="#111315"/></svg>`
  },
  {
    term: "Arco de herradura",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco cuyo trazado sobrepasa la semicircunferencia y cuyo perfil se cierra hacia el interior por debajo de la línea de impostas, propio del arte visigodo e hispanomusulmán.",
    example: "Sala de oración (haram) de la Mezquita de Córdoba.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M62,82 L62,56 A30,30 0 1 1 118,56 L118,82" fill="none" stroke="#1B3B5A" stroke-width="2.4"/><line x1="48" y1="42" x2="132" y2="42" stroke="#868E96" stroke-dasharray="3 3"/></svg>`
  },
  {
    term: "Arco de medio punto",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco de directriz semicircular uniforme generado por una curva de 180 grados con un único centro en la línea de arranque, característico del arte romano, románico y renacentista.",
    example: "Acueducto de Segovia y arcadas del Coliseo de Roma.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M50,82 L50,52 A40,40 0 0 1 130,52 L130,82" fill="none" stroke="#1B3B5A" stroke-width="2.4"/><line x1="40" y1="52" x2="140" y2="52" stroke="#868E96" stroke-dasharray="3 3"/></svg>`
  },
  {
    term: "Arco fajón (o perpiaño)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco dispuesto de forma transversal al eje longitudinal de la nave para ceñir, dividir en tramos y reforzar estructuralmente una bóveda de cañón.",
    example: "Bóvedas de cañón de las iglesias románicas de peregrinación y Santa María del Naranco.",
    diagram: null
  },
  {
    term: "Arco formero",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco paralelo al eje longitudinal de la iglesia que comunica la nave central con las laterales y soporta el muro superior de separación.",
    example: "Alzado interior de las iglesias románicas y catedrales góticas.",
    diagram: null
  },
  {
    term: "Arco peraltado",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Arco que presenta una altura (flecha) superior a la mitad de su luz al incorporar un tramo recto vertical entre la imposta y el nacimiento de la curva semicircular.",
    example: "Arquitectura prerrománica asturiana (Santa María del Naranco) y Patio de los Leones.",
    diagram: null
  },
  {
    term: "Arquitrabe (o dintel)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Elemento horizontal sostenido que cierra un vano o constituye la parte inferior del entablamento clásico apoyada directamente sobre los capiteles de las columnas.",
    example: "Entablamento dórico del Partenón de Atenas.",
    diagram: null
  },
  {
    term: "Arquivolta",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Cada una de las molduras o bandas concéntricas de dovelas que decoran y definen el abocinado de una portada monumental románica o gótica.",
    example: "Portada central de la Catedral de Amiens y Puerta del Sarmental de Burgos.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M40,82 A50,50 0 0 1 140,82" fill="none" stroke="#1B3B5A" stroke-width="2"/><path d="M52,82 A38,38 0 0 1 128,82" fill="none" stroke="#1B3B5A" stroke-width="1.6"/><path d="M64,82 A26,26 0 0 1 116,82" fill="none" stroke="#111315" stroke-width="1.4"/></svg>`
  },
  {
    term: "Ataurique",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Motivo ornamental hispanomusulmán basado en la estilización geométrica y simétrica de formas vegetales, zarcillos y hojas de acanto.",
    example: "Paneles tallados de la maqsura de la Mezquita de Córdoba y yeserías de la Alhambra.",
    diagram: null
  },
  {
    term: "Baldaquino",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Templete o dosel sustentado por columnas que cubre y realza un altar, sepulcro o espacio sagrado principal en el interior de un templo.",
    example: "Baldaquino de San Pedro del Vaticano, obra de Gian Lorenzo Bernini.",
    diagram: null
  },
  {
    term: "Bóveda de cañón",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Cubierta continua de superficie semicilíndrica generada por la proyección longitudinal y rectilínea de un arco de medio punto sobre muros o arcos paralelos.",
    example: "Nave central de iglesias románicas y arquitectura romana monumental.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><path d="M35,76 L35,48 A32,32 0 0 1 99,48 L99,76" fill="none" stroke="#111315" stroke-width="1.8"/><path d="M81,64 L81,36 A32,32 0 0 1 145,36 L145,64" fill="none" stroke="#1B3B5A" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="67" y1="16" x2="113" y2="4" stroke="#111315" stroke-width="1.2"/><line x1="99" y1="48" x2="145" y2="36" stroke="#111315" stroke-width="1.2"/></svg>`
  },
  {
    term: "Bóveda de crucería",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Bóveda formada por el cruce diagonal de arcos o nervios que concentran las cargas estructurales en pilares o soportes aislados, característica de la arquitectura gótica.",
    example: "Bóveda cuatripartita de la nave central de la Catedral de Amiens.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><rect x="45" y="14" width="90" height="62" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/><line x1="45" y1="14" x2="135" y2="76" stroke="#1B3B5A" stroke-width="2"/><line x1="135" y1="14" x2="45" y2="76" stroke="#1B3B5A" stroke-width="2"/><circle cx="90" cy="45" r="4" fill="#1B3B5A"/></svg>`
  },
  {
    term: "Cariátide",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Escultura femenina de cuerpo entero que sustituye al fuste de una columna o pilar cumpliendo función sustentante bajo un entablamento.",
    example: "Tribuna de las Cariátides en el Erecteion de la Acrópolis de Atenas.",
    diagram: null
  },
  {
    term: "Cimborrio",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Estructura cilíndrica, octogonal o prismática levantada sobre el crucero de un templo para aportar luz cenital e incrementar la elevación interior.",
    example: "Cimborrio octogonal de la Catedral de Burgos y templos románicos del Duero.",
    diagram: null
  },
  {
    term: "Claustro",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Patio cuadrangular a cielo abierto flanqueado por cuatro galerías porticadas con arquerías que articula las dependencias y la vida comunitaria de un monasterio o catedral.",
    example: "Claustro del monasterio de Santo Domingo de Silos.",
    diagram: null
  },
  {
    term: "Columna adosada",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Elemento vertical de sostén de fuste cilíndrico que aparece adosado o parcialmente embebido en el paramento de un muro o en el núcleo de un pilar compuesto.",
    example: "Fachada del Coliseo de Roma y pilares compuestos románicos.",
    diagram: null
  },
  {
    term: "Columna salomónica",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Columna de fuste retorcido en espiral o helicoidal que imprime un acusado dinamismo visual y escultórico a la arquitectura y los retablos barrocos.",
    example: "Baldaquino de San Pedro de Bernini y retablos barrocos hispánicos.",
    diagram: null
  },
  {
    term: "Contrafuerte (o estribo)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Refuerzo macizo de fábrica pétrea adosado al muro exterior (o exento mediante arbotantes en el gótico) para absorber y contrarrestar los empujes laterales transmitidos por arcos y bóvedas.",
    example: "Contrafuertes exteriores de Santa María del Naranco y de la Catedral de Amiens.",
    diagram: null
  },
  {
    term: "Crucero",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Espacio central delimitado por la intersección de la nave principal con la nave transversal o transepto en una iglesia de planta de cruz.",
    example: "Crucero de la Catedral de Amiens y de las iglesias de peregrinación románicas.",
    diagram: null
  },
  {
    term: "Cúpula (tambor, casquete y linterna)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Bóveda semiesférica o poligonal que cubre un espacio de planta cuadrada, circular u octogonal; suele elevarse sobre un cuerpo de luces (tambor), conformar una semiesfera (casquete) y rematarse con un templete superior calado (linterna).",
    example: "Cúpula de Santa María de las Flores en Florencia (Brunelleschi) y Panteón de Roma.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><rect x="82" y="10" width="16" height="10" fill="#FFFFFF" stroke="#1B3B5A" stroke-width="1.3"/><path d="M46,56 Q46,20 90,20 Q134,20 134,56 Z" fill="rgba(27,59,90,0.12)" stroke="#111315" stroke-width="1.8"/><rect x="46" y="56" width="88" height="22" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/><text x="90" y="70" text-anchor="middle" font-size="9" fill="#4B525A">Tambor</text></svg>`
  },
  {
    term: "Entablamento",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Conjunto horizontal sustentado sobre las columnas en los órdenes clásicos, compuesto de abajo arriba por arquitrabe, friso y cornisa.",
    example: "Fachada octástila del Partenón de Atenas.",
    diagram: null
  },
  {
    term: "Frontón",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Remate triangular (o curvo/partido en el Barroco) formado por las vertientes del tejado sobre el entablamento de una fachada clásica, que encierra en su interior el tímpano.",
    example: "Frontón occidental del Partenón y pórtico del Panteón de Roma.",
    diagram: null
  },
  {
    term: "Gablete",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Remate triangular muy agudo y decorado con frondas que corona los arcos y portadas en la arquitectura gótica para acentuar su verticalidad.",
    example: "Portadas occidentales de la Catedral de Amiens.",
    diagram: null
  },
  {
    term: "Girola (o deambulatorio)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Pasillo semicircular o poligonal que prolonga las naves laterales rodeando el ábside o altar mayor para permitir el tránsito de los peregrinos sin interrumpir el culto.",
    example: "Cabecera de doble girola de la Catedral de Amiens.",
    diagram: null
  },
  {
    term: "Mocárabe",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Elemento decorativo islámico compuesto por prismas yuxtapuestos y descendentes con superficie inferior cóncava, dispuestos a modo de estalactitas en bóvedas, cúpulas y capiteles.",
    example: "Bóvedas de las salas de Dos Hermanas y Abencerrajes en la Alhambra y cúpula mardanisí de Santa Clara la Real.",
    diagram: null
  },
  {
    term: "Parteluz (o mainel)",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Elemento vertical, en forma de columna o pilar esculpido, que divide en dos vanos iguales la luz de una portada o ventanal medieval.",
    example: "El Beau Dieu en el parteluz de la Catedral de Amiens y el obispo en la Puerta del Sarmental de Burgos.",
    diagram: null
  },
  {
    term: "Pechina",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Cada uno de los cuatro triángulos esféricos invertidos que permiten pasar estructuralmente de una planta cuadrada inferior a una base circular superior sobre la que asentar una cúpula.",
    example: "Gran cúpula de Santa Sofía de Constantinopla.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><rect x="48" y="14" width="84" height="62" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/><circle cx="90" cy="45" r="30" fill="#F8F9FA" stroke="#1B3B5A" stroke-width="1.8"/><path d="M48,14 L70,14 A30,30 0 0 0 48,36 Z" fill="rgba(27,59,90,0.22)"/><path d="M132,14 L110,14 A30,30 0 0 1 132,36 Z" fill="rgba(27,59,90,0.22)"/></svg>`
  },
  {
    term: "Pilastra",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Soporte vertical de sección prismática o cuadrangular adosado al paramento de un muro, dotado habitualmente de basa y capitel conforme a los órdenes clásicos.",
    example: "Cuarto piso del Coliseo de Roma y arquitectura renacentista y barroca.",
    diagram: null
  },
  {
    term: "Tímpano",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Espacio semicircular o apuntado comprendido entre el dintel y las arquivoltas de una portada medieval, o espacio triangular encerrado por las cornisas de un frontón clásico.",
    example: "Tímpano con el Pantocrátor de la Puerta del Sarmental (Burgos) y Juicio Final de Amiens.",
    diagram: null
  },
  {
    term: "Transepto",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Nave transversal que corta en ángulo recto a la nave longitudinal de una iglesia, configurando los brazos de la planta de cruz latina.",
    example: "Planta de cruz latina de la Catedral de Amiens.",
    diagram: null
  },
  {
    term: "Triforio",
    discipline: "Arquitectura",
    pauOfficial: true,
    definition: "Galería estrecha y calada con arquillos, abierta en el espesor del muro sobre las naves laterales y situada inmediatamente bajo las ventanas del claristorio en las catedrales góticas.",
    example: "Alzado interior tripartito de la Catedral de Amiens.",
    diagram: null
  },

  // --- Escultura ---
  {
    term: "Bajorrelieve y altorrelieve",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Modalidades de escultura no exenta adherida a un plano de fondo: en el bajorrelieve las figuras sobresalen menos de la mitad de su volumen real; en el altorrelieve sobresalen más de la mitad.",
    example: "Friso helicoidal en bajorrelieve de la Columna de Trajano y altorrelieve del Altar de Pérgamo.",
    diagram: null
  },
  {
    term: "Bulto redondo (o escultura exenta)",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Escultura tridimensional completamente separada de cualquier muro o plano de fondo, concebida para ser rodeada y contemplada desde múltiples puntos de vista.",
    example: "Doríforo de Policleto y los David de Donatello, Miguel Ángel y Bernini.",
    diagram: null
  },
  {
    term: "Canon",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Regla o sistema de proporciones ideales entre las partes del cuerpo humano y el conjunto; Policleto estableció el canon clásico de siete cabezas y Lisipo lo estilizó a ocho.",
    example: "Doríforo de Policleto (siglo V a. C.).",
    diagram: null
  },
  {
    term: "Contraposto",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Disposición armónica y opuesta de las partes del cuerpo humano en la que el peso recae sobre una pierna tensa mientras la otra queda libre y flexionada, generando inclinación compensada de caderas y hombros.",
    example: "Doríforo de Policleto, Augusto de Prima Porta y David de Donatello y Miguel Ángel.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><line x1="90" y1="10" x2="90" y2="82" stroke="#CED4DA" stroke-dasharray="3 3"/><line x1="66" y1="26" x2="114" y2="34" stroke="#1B3B5A" stroke-width="2.2"/><line x1="68" y1="56" x2="112" y2="48" stroke="#1B3B5A" stroke-width="2.2"/><path d="M90,18 Q96,38 86,52 L82,78 M92,51 L104,76" fill="none" stroke="#111315" stroke-width="1.8"/><text x="122" y="34" font-size="8.5" fill="#4B525A">Hombros</text><text x="120" y="54" font-size="8.5" fill="#4B525A">Caderas</text></svg>`
  },
  {
    term: "Encarnación",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Procedimiento pictórico propio de la imaginería española consistente en aplicar tonos carnales —a pulimento brillante o mate— sobre la talla de madera estucada para imitar la piel humana.",
    example: "Rostro y manos del ángel y Cristo en La oración en el huerto de Francisco Salzillo.",
    diagram: null
  },
  {
    term: "Estofado",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Técnica de policromía sobre escultura en madera en la que se aplica pan de oro, se cubre con pintura al temple y luego se raspa con un grafio para dejar ver motivos dorados imitando tejidos ricos.",
    example: "Vestiduras de las tallas procesionales de Francisco Salzillo.",
    diagram: null
  },
  {
    term: "Hieratismo",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Actitud rígida, solemne, frontal e inexpresiva propia de imágenes sagradas y cortesanas que buscan transmitir eternidad y trascendencia por encima de la emoción humana.",
    example: "Pantocrátor de San Clemente de Tahüll y mosaicos bizantinos de Rávena.",
    diagram: null
  },
  {
    term: "Imaginería",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Arte de la talla de imágenes sagradas en madera policromada destinadas al culto en retablos o pasos procesionales, de extraordinario desarrollo en el Barroco español y murciano.",
    example: "Pasos de Semana Santa de Francisco Salzillo en Murcia.",
    diagram: null
  },
  {
    term: "Schiacciato (o stiacciato)",
    discipline: "Escultura",
    pauOfficial: true,
    definition: "Relieve extraordinariamente aplanado, casi inciso en el mármol, que mediante variaciones milimétricas de espesor crea una ilusión pictórica de profundidad atmosférica.",
    example: "Relieves en mármol de Donatello en el Quattrocento.",
    diagram: null
  },

  // --- Pintura y técnicas ---
  {
    term: "Bodegón (o naturaleza muerta)",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Género pictórico centrado en la representación de objetos inanimados —frutas, vasijas, flores, instrumentos o enseres cotidianos— organizados compositivamente sobre una mesa o repisa.",
    example: "Bodegón: manzanas y naranjas de Cézanne y La mesa del músico de Juan Gris.",
    diagram: null
  },
  {
    term: "Claroscuro",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Distribución graduada de luces y sombras en una pintura o dibujo para modelar el volumen tridimensional de las figuras y crear atmósfera espacial.",
    example: "El tributo de la moneda de Masaccio y La ronda de noche de Rembrandt.",
    diagram: null
  },
  {
    term: "Collage",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Técnica vanguardista iniciada en el cubismo sintético consistente en adherir sobre el lienzo fragmentos de materiales reales (papel de periódico, tela, partituras o madera).",
    example: "Obras de cubismo sintético de Pablo Picasso, Georges Braque y Juan Gris.",
    diagram: null
  },
  {
    term: "Dripping",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Técnica pictórica del expresionismo abstracto basada en dejar gotear o salpicar pintura fluida directamente sobre un lienzo colocado en el suelo mediante el movimiento gestual del cuerpo.",
    example: "Composición 1 (Number 1A) de Jackson Pollock.",
    diagram: null
  },
  {
    term: "Escorzo",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Recurso representativo que dispone una figura u objeto en dirección oblicua o perpendicular al plano del cuadro, acortando sus proporciones reales para generar intensa sensación de profundidad.",
    example: "Figuras celestes y condenados de El Juicio Final de Miguel Ángel.",
    diagram: null
  },
  {
    term: "Esfumado (sfumato)",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Técnica de transición suavísima entre luces y sombras mediante veladuras que difuminan los contornos, envolviendo figuras y paisajes en una neblina atmosférica; aportación característica de Leonardo da Vinci.",
    example: "La última cena y La Gioconda de Leonardo da Vinci.",
    diagram: null
  },
  {
    term: "Óleo",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Técnica pictórica en la que los pigmentos se aglutinan con aceites secantes (como el de linaza), permitiendo secado lento, veladuras traslúcidas, correcciones precisas y riqueza tonal.",
    example: "Las Meninas de Velázquez y La ronda de noche de Rembrandt.",
    diagram: null
  },
  {
    term: "Perspectiva aérea",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Método de representación espacial que sugiere la profundidad imitando el efecto óptico de la atmósfera: los planos lejanos pierden nitidez, reducen el contraste y viran hacia tonos azulados y fríos.",
    example: "Las Meninas de Velázquez y los fondos paisajísticos de Leonardo da Vinci.",
    diagram: null
  },
  {
    term: "Perspectiva lineal",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Sistema geométrico codificado en el Quattrocento en el que todas las líneas ortogonales paralelas convergen en un punto de fuga situado sobre la línea del horizonte, reduciendo proporcionalmente las figuras con la distancia.",
    example: "El tributo de la moneda de Masaccio y La última cena de Leonardo da Vinci.",
    diagram: `<svg viewBox="0 0 180 90" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="90" fill="#F8F9FA"/><line x1="12" y1="42" x2="168" y2="42" stroke="#868E96" stroke-dasharray="3 3"/><line x1="12" y1="12" x2="90" y2="42" stroke="#1B3B5A" stroke-width="1.2"/><line x1="168" y1="12" x2="90" y2="42" stroke="#1B3B5A" stroke-width="1.2"/><line x1="12" y1="82" x2="90" y2="42" stroke="#1B3B5A" stroke-width="1.2"/><line x1="168" y1="82" x2="90" y2="42" stroke="#1B3B5A" stroke-width="1.2"/><circle cx="90" cy="42" r="3.5" fill="#111315"/></svg>`
  },
  {
    term: "Tenebrismo",
    discipline: "Pintura",
    pauOfficial: true,
    definition: "Uso extremo y dramático del claroscuro en el que las figuras emergen con nitidez de un fondo sumido en tinieblas gracias a un foco de luz diagonal, intensa y dirigida.",
    example: "La vocación de San Mateo de Caravaggio y obras tempranas de Artemisia Gentileschi.",
    diagram: null
  },

  // --- Estilos y teoría del arte ---
  {
    term: "Abstracción",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Lenguaje artístico del siglo XX que prescinde de la representación figurativa del mundo visible para expresarse exclusivamente mediante formas, colores, líneas y gestos autónomos.",
    example: "Composición 1 de Jackson Pollock (expresionismo abstracto).",
    diagram: null
  },
  {
    term: "Dadaísmo",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Movimiento de vanguardia surgido durante la Primera Guerra Mundial (Zúrich, 1916) que cuestiona la razón burguesa y el concepto tradicional de obra de arte mediante la ironía, el azar y el ready-made.",
    example: "La fuente de Marcel Duchamp (1917).",
    diagram: null
  },
  {
    term: "Expresionismo",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Corriente artística que subordina la fidelidad naturalista a la exteriorización intensa de las emociones subjetivas, la angustia existencial y la tensión psicológica mediante deformación lineal y color antinatural.",
    example: "El grito de Edvard Munch (1893).",
    diagram: null
  },
  {
    term: "Iconografía e iconología",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Disciplinas de análisis del significado visual sistematizadas por Erwin Panofsky: la iconografía identifica temas, personajes, atributos y fuentes literarias; la iconología interpreta su sentido cultural, filosófico e ideológico profundo.",
    example: "Lectura neoplatónica de El nacimiento de Venus o mito de Aracne en Las hilanderas.",
    diagram: null
  },
  {
    term: "Land art",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Tendencia contemporánea nacida a finales de los años sesenta que interviene directamente sobre el paisaje natural a gran escala empleando materiales del propio entorno (roca, tierra, agua, sal).",
    example: "Spiral Jetty de Robert Smithson (1970, Gran Lago Salado de Utah).",
    diagram: null
  },
  {
    term: "Performance",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Manifestación de arte contemporáneo de acción en vivo donde el propio cuerpo del artista, el tiempo real y la relación directa con el público constituyen el soporte de la obra.",
    example: "La artista está presente de Marina Abramović (MoMA, 2010).",
    diagram: null
  },
  {
    term: "Videoarte",
    discipline: "Estilos y teoría",
    pauOfficial: true,
    definition: "Práctica artística surgida desde la década de 1960 que utiliza la imagen electrónica en movimiento, el sonido y la instalación espacial con fines poéticos, contemplativos o críticos al margen de la narrativa cinematográfica convencional.",
    example: "The Crossing de Bill Viola (1996).",
    diagram: null
  }
];

export const GLOSSARY_TERMS = RAW_GLOSSARY_TERMS.map((item) => {
  const media = GLOSSARY_MEDIA[item.term] || {};
  return {
    term: item.term,
    discipline: item.discipline,
    pauOfficial: item.pauOfficial,
    definition: item.definition,
    example: item.example,
    image: media.image || "",
    imageCaption: media.caption || ""
  };
});
