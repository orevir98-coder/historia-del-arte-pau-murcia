// Las 8 comparativas oficiales del examen PAU de Historia del arte (Región de Murcia)
// Bloque III (2 puntos): 0,50 p. identificación + 1,50 p. relación formal, iconográfica y contextual

export const OFFICIAL_COMPARISONS = [
  {
    id: "comp1",
    code: "Comparativa PAU 1",
    title: "Doríforo de Policleto frente a Augusto de Prima Porta",
    leftId: "doriforo",
    rightId: "augusto_prima_porta",
    synthesis: "Muestra la continuidad formal del clasicismo griego (canon y contraposto) y su transformación funcional en Roma desde la búsqueda ideal de belleza atlética hacia la propaganda política imperial.",
    rows: [
      ["Marco histórico y función", "Atenas clásica del siglo V a. C.: tratado visual del canon de proporciones y exaltación de la kalokagathia cívica.", "Roma imperial de Augusto (c. 20 a. C. – 14 d. C.): retrato oficial de propaganda para legitimar la Pax Augusta y el Principado."],
      ["Composición y actitud", "Contraposto equilibrado de quiasmo (pierna de apoyo y brazo opuesto tensos) en reposo sereno.", "Retoma exactamente el contraposto del Doríforo, pero eleva el brazo derecho en gesto oratorio de mando (adlocutio)."],
      ["Desnudez e indumentaria", "Desnudez heroica integral que permite exhibir la armonía anatómica y matemática del cuerpo.", "Indumentaria militar imperial (coraza historiada y paludamentum); solo los pies descalzos aluden a su divinización."],
      ["Idealización frente a retrato", "Rostro arquetípico e impersonal sin rasgos individuales ni emoción pasajera.", "Fusión de idealización clasicista juvenil con rasgos fisonómicos reconocibles del emperador (retrato romano)."]
    ]
  },
  {
    id: "comp2",
    code: "Comparativa PAU 2",
    title: "Fachada de la Catedral de Amiens frente a la Puerta del Sarmental de Burgos",
    leftId: "catedral_amiens",
    rightId: "puerta_sarmental",
    synthesis: "Ilustra la estrecha filiación del gótico clásico castellano del siglo XIII con el foco creador de la Île-de-France y Picardía (Amiens y Reims), compartiendo lenguaje arquitectónico y humanización escultórica.",
    rows: [
      ["Ubicación y cronología", "Fachada occidental de la Catedral de Amiens (Francia, 1220–1269), cumbre del gótico clásico francés.", "Brazo sur del transepto de la Catedral de Burgos (España, c. 1230–1240), puerta de entrada del gótico clásico en Castilla."],
      ["Estructura de portada", "Triple portada monumental abocinada con profundos gabletes, parteluz, dintel, tímpano y arquivoltas pobladas radialmente.", "Portada única abocinada de arco apuntado con parteluz, dintel corrido, tímpano y tres arquivoltas con figuras radiales."],
      ["Programa iconográfico", "Juicio Final en la portada central presidido por el Beau Dieu en el parteluz y apóstoles humanizados en las jambas.", "Maiestas Domini gótica en el tímpano con Cristo enseñante, Tetramorfos y evangelistas escribiendo sobre pupitres; apóstoles dialogando en el dintel."],
      ["Tratamiento escultórico", "Naturalismo sereno, caída elegante de paños, volumen creciente e individualización de rostros superando la rigidez románica.", "Obra de talleres formados en Amiens: plena asimilación del naturalismo gótico francés adaptado a una claridad compositiva castellana."]
    ]
  },
  {
    id: "comp3",
    code: "Comparativa PAU 3",
    title: "La evolución del David: Donatello, Miguel Ángel y Bernini",
    leftId: "david_donatello",
    rightId: "david_bernini",
    thirdId: "david_miguel_angel",
    synthesis: "Recorrido magistral por tres siglos de escultura (Quattrocento, Cinquecento y Barroco) a través del mismo tema bíblico, evidenciando el paso del reposo intelectual a la tensión contenida y a la acción teatral desatada.",
    rows: [
      ["Instante elegido", "Donatello (c. 1440): reposo sereno posterior a la victoria, con la cabeza de Goliat bajo el pie.", "Miguel Ángel (1501–1504): instante previo al combate, concentración heroica y tensión latente. / Bernini (1623–1624): instante fugaz y culminante del lanzamiento."],
      ["Composición y espacio", "Composición cerrada y equilibrada en contraposto praxiteliano de silueta sinuosa.", "Composición abierta, diagonal y helicoidal en aspa (Bernini) que rompe el bloque e invade el espacio del espectador."],
      ["Anatomía y expresión", "Adolescente esbelto de rostro ensimismado e impasible en bronce pulido.", "Anatomía hercúlea contenida con ceño fruncido (Miguel Ángel) frente al esfuerzo físico extremo y rostro contraído en mármol (Bernini)."],
      ["Significado cultural", "Humanismo neoplatónico florentino y recuperación del primer desnudo exento moderno.", "Orgullo republicano cívico (Miguel Ángel) frente a la fe militante, el dinamismo y la teatralidad contrarreformista (Bernini)."]
    ]
  },
  {
    id: "comp4",
    code: "Comparativa PAU 4",
    title: "Las Meninas de Velázquez frente a La familia de Carlos IV de Goya",
    leftId: "las_meninas",
    rightId: "familia_carlos_iv",
    synthesis: "Contrasta dos retratos regios colectivos del Museo del Prado separados por casi siglo y medio: la atmósfera ilusionista y dignidad cortesana del Barroco velazqueño frente a la lucidez crítica de Goya en la crisis del Antiguo Régimen.",
    rows: [
      ["Espacio y perspectiva", "Profundidad magistral creada mediante perspectiva aérea, sucesión de planos luminosos y reflejo en el espejo.", "Espacio cerrado, plano y opresivo en friso paralelo al lienzo que comprime a los trece personajes contra el muro."],
      ["Presencia del pintor", "Velázquez se autorretrata en plano destacado afirmando la nobleza intelectual de la pintura y su vínculo con el rey.", "Goya homenajea a Velázquez autorretratándose a la izquierda, pero sumergido en la penumbra como testigo distante y silencioso."],
      ["Luz y pincelada", "Focos de luz graduados y atmósfera envolvente con pincelada fluida y abreviada.", "Luz cruda y frontal con extraordinario virtuosismo matérico en sedas, medallas y bordados de pincelada vibrante."],
      ["Enfoque psicológico", "Naturalidad digna y compleja puesta en escena cortesana en torno a la infanta Margarita y los reyes reflejados.", "Realismo psicológico implacable sin idealización que expone la fragilidad humana e institucional de la familia real."]
    ]
  },
  {
    id: "comp5",
    code: "Comparativa PAU 5",
    title: "La vocación de San Mateo (Caravaggio) frente a El triunfo de Baco y Ariadna (Carracci)",
    leftId: "vocacion_san_mateo",
    rightId: "triunfo_baco_ariadna",
    synthesis: "Los dos manifiestos antagónicos y coetáneos de la Roma de 1600 que superan el Manierismo e inauguran las dos grandes vías del Barroco italiano: naturalismo tenebrista frente a clasicismo académico.",
    rows: [
      ["Función y temática", "Pintura religiosa pública contrarreformista (Capilla Contarelli) sobre la conversión evangélica y la gracia.", "Fresco cortesano profano y privado (Palacio Farnesio) de tema mitológico ovidiano para celebrar una boda aristocrática."],
      ["Luz y color", "Tenebrismo radical: fondo oscuro y haz de luz diagonal intenso como metáfora teológica; paleta terrosa y sobria.", "Luz clara, homogénea y diáfana sin sombras violentas; cromatismo rico, vivo y luminoso de raíz veneciana."],
      ["Espacio y composición", "Interior contemporáneo cotidiano en composición asimétrica y horizontal cargada de tensión psicológica.", "Quadro riportato en friso procesional clásico y equilibrado inspirado en sarcófagos romanos, Rafael y Miguel Ángel."],
      ["Concepto de belleza", "Naturalismo crudo con tipos populares de la calle vestidos a la moda del siglo XVII.", "Idealismo clasicista (Idea del bello) con anatomías hercúleas, tersas y armónicas."]
    ]
  },
  {
    id: "comp6",
    code: "Comparativa PAU 6",
    title: "San Carlo alle Quattro Fontane (Borromini) frente a la Plaza de San Pedro (Bernini)",
    leftId: "san_carlo_quattro_fontane",
    rightId: "plaza_san_pedro",
    synthesis: "Sintetiza la célebre rivalidad arquitectónica del Barroco romano entre el dinamismo geométrico ondulante y anticlásico de Borromini y la grandiosidad escenográfica clasicista de Bernini.",
    rows: [
      ["Escala y contexto urbano", "Iglesia conventual diminuta encajada en una esquina estrecha e irregular de Roma (padres trinitarios).", "Colosal intervención urbanística abierta ante la Basílica de San Pedro por encargo papal de Alejandro VII."],
      ["Concepción espacial", "Planta mixtilínea generada por triángulos y elipse de muros ondulantes continuos y cúpula oval casetonada.", "Yuxtaposición clara de plaza trapezoidal y gran plaza elíptica abrazada por cuatro hileras de columnas toscanas."],
      ["Materiales y ornamento", "Materiales humildes (ladrillo y estuco blanco) ennoblecidos por una invención geométrica audaz y muros cóncavo-convexos.", "Travertino monumental, respeto por el lenguaje de los órdenes clásicos y síntesis de arquitectura y estatuaria."],
      ["Sensación visual", "Dinamismo inestable, luz blanca cenital y sorpresa constante en un espacio íntimo y vibrante.", "Solemnidad acogedora, claridad axial y gran teatro propagandístico de la Iglesia triunfante."]
    ]
  },
  {
    id: "comp7",
    code: "Comparativa PAU 7",
    title: "El caminante sobre el mar de nubes (Friedrich) frente a El taller del pintor (Courbet)",
    leftId: "caminante_mar_nubes",
    rightId: "taller_pintor",
    synthesis: "Enfrenta las dos grandes poéticas pictóricas del siglo XIX: el idealismo introspectivo y lo sublime natural del Romanticismo alemán frente al compromiso material, objetivo y social del Realismo francés.",
    rows: [
      ["Visión del mundo", "Romanticismo (1818): exaltación del yo solitario, el sentimiento trascendente y el infinito frente a la naturaleza.", "Realismo (1855): observación objetiva de la sociedad contemporánea, sus clases sociales y el papel cívico del artista."],
      ["Composición y escala", "Formato vertical íntimo, simetría piramidal y figura solitaria de espaldas (Rückenfigur) abierta al horizonte.", "Formato monumental de pintura de historia, composición horizontal tripartita poblada por treinta figuras reales."],
      ["Luz, color y técnica", "Atmósfera fría y neblinosa de azules, grises y blancos con pincelada limpia y precisa.", "Interior terroso de ocres y pardos con pincelada densa, pastosa y uso de espátula."],
      ["Relación con la realidad", "El paisaje natural se transfigura en metáfora espiritual del alma y lo divino.", "La realidad social concreta sustituye a los mitos e idealizaciones académicas como verdadero tema del arte."]
    ]
  },
  {
    id: "comp8",
    code: "Comparativa PAU 8",
    title: "La joven de la mandolina (Picasso) frente a La mesa del músico (Juan Gris)",
    leftId: "joven_mandolina",
    rightId: "mesa_musico_gris",
    synthesis: "Permite distinguir con precisión las dos grandes etapas del Cubismo: la descomposición hermética y casi monocroma del cubismo analítico (1910) frente a la recomposición cromática y el collage del cubismo sintético (1913–1914).",
    rows: [
      ["Etapa y cronología", "Cubismo analítico (Picasso, 1910): análisis extremo de la figura mediante múltiples puntos de vista.", "Cubismo sintético (Juan Gris, 1913–1914): síntesis selectiva de los rasgos esenciales y reconocibles del objeto."],
      ["Planos y legibilidad", "Múltiples facetas pequeñas, angulosas y traslúcidas que funden figura y fondo rozando la abstracción.", "Planos amplios, nítidos y ordenados arquitectónicamente que devuelven claridad visual al bodegón."],
      ["Color y materia", "Monocromía austera de ocres, grises y pardos para no distraer del análisis espacial.", "Recuperación del color vivo y contrastado junto a la incorporación de texturas reales y collage (papier collé)."],
      ["Método creativo", "Inductivo: parte del objeto real (modelo con mandolina) y lo descompone en geometría.", "Deductivo: parte de una arquitectura geométrica plana para hacer emerger los objetos (guitarra, partitura, mesa)."]
    ]
  }
];
