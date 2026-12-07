// Temas oficiales PAU Región de Murcia (Bloque I · 3 puntos) — Parte 2 (Temas 7–8 + 4 Temas complementarios del temario)
// Basados íntegramente en los dossieres de currículo oficial PAU de la Región de Murcia y cuaderno "Historia del Arte" (currículo oficial PAU de la Región de Murcia)

export const PAU_TOPICS_PART_2 = [
  {
    id: "tema7",
    code: "Tema PAU 7",
    official: true,
    title: "Siglo XIX: Romanticismo, Realismo e Impresionismo",
    chronology: "Siglo XIX (c. 1808 – 1890)",
    periodId: "romanticismo-realismo",
    examPrompt: "A partir de la imagen propuesta (El tres de mayo de 1808, El caminante sobre el mar de nubes, El taller del pintor o Niños jugando con gato), analiza las claves históricas y estilísticas del Romanticismo, el Realismo y el Impresionismo.",
    linkedWorkIds: ["fusilamientos_3_mayo", "caminante_mar_nubes", "taller_pintor", "nino_gato_cassatt", "impresion_sol_naciente"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto revolucionario, independencia artística y legado de Goya (1,50 puntos)",
      paragraphs: [
        "El arte del siglo XIX se despliega en una Europa transformada radicalmente por la Revolución francesa (1789), las guerras napoleónicas, los ciclos revolucionarios liberales y obreros (1820, 1830, 1848) y la Revolución Industrial, que consolidó a la burguesía e hizo emerger al proletariado urbano. En este escenario, los artistas se emancipan progresivamente del antiguo mecenazgo eclesiástico y cortesano para enfrentarse al control estético de las Academias y del Salón oficial de París, mientras innovaciones decisivas —la invención de la fotografía (1839), los tubos industriales de óleo y la difusión de la estampa japonesa (ukiyo-e)— redefinen la mirada pictórica.",
        "Puente indiscutible hacia toda la pintura moderna es Francisco de Goya (1746–1828). Tras sus luminosos cartones para tapices y la crisis provocada por su sordera (1792), Goya conjugó la sátira ilustrada (Los Caprichos) y la penetración psicológica implacable (La familia de Carlos IV, 1800) con la denuncia universal del horror bélico en Los desastres de la guerra y El tres de mayo de 1808 (1814, Museo del Prado), donde el pueblo anónimo sustituye al héroe clásico en una composición dramática de pincelada suelta, luz nocturna cruda y profunda empatía humana que anticipa el Romanticismo, el Realismo y el Expresionismo (culminando en las Pinturas negras)."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: fundamentos estéticos y técnicos de los tres grandes movimientos (1,00 punto)",
      subsections: [
        {
          title: "1. Romanticismo (primera mitad del siglo XIX): libertad, sentimiento y lo sublime",
          text: "Reacción directa frente a la frialdad normativa del Neoclasicismo, el Romanticismo exalta el genio individual, la pasión, lo irracional, la historia nacional, lo exótico y la experiencia de lo sublime ante una naturaleza indómita. Frente al dibujo lineal académico de Ingres, los románticos defienden la primacía del color, la pincelada suelta y pastosa, las composiciones dinámicas en diagonal, los contrastes dramáticos de luz y la elevación del paisaje a género autónomo como proyección del alma del artista."
        },
        {
          title: "2. Realismo (h. 1848–1870): objetividad social y pintura del natural",
          text: "Tras las revoluciones de 1848, el Realismo rechaza tanto la idealización académica como la evasión sentimental romántica para ofrecer una representación objetiva, veraz y comprometida de la sociedad contemporánea. Campesinos, obreros y escenas cotidianas pasan a protagonizar lienzos de gran formato reservados hasta entonces a la pintura de historia, apoyándose en el ejemplo de la pintura directa al aire libre de Camille Corot y la Escuela de Barbizón (Théodore Rousseau)."
        },
        {
          title: "3. Impresionismo (desde 1874): captación perceptiva de la luz y revolución óptica",
          text: "Rechazados del Salón oficial, los impresionistas inauguran en 1874 su primera exposición independiente en el estudio del fotógrafo Nadar en París (donde Impresión, sol naciente de Monet origina el apelativo acuñado por Louis Leroy). Frente a la pintura conceptual de taller, proponen una «pintura para el ojo» basada en el plein air (aire libre), la desaparición del dibujo cerrado, la supresión del negro y del claroscuro tradicional, las sombras coloreadas según la ley de contrastes simultáneos de Chevreul, la pincelada breve en coma para generar mezcla óptica en la retina, y la adopción de encuadres instantáneos de la fotografía y perspectivas oblicuas del ukiyo-e japonés."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: principales escuelas, autores y obras maestras (0,50 puntos)",
      subsections: [
        {
          title: "1. Maestros y obras del Romanticismo",
          text: "En Francia brillan Théodore Géricault (La balsa de la Medusa, 1819, crónica trágica contemporánea en composición piramidal tensa) y Eugène Delacroix (Las matanzas de Quíos, La muerte de Sardanápalo y La libertad guiando al pueblo, 1830, icono revolucionario de pincelada vibrante). En Alemania, Caspar David Friedrich plasma el paisaje espiritual y contemplativo en El caminante sobre el mar de nubes (1818, figura de espaldas o Rückenfigur ante el infinito). En Inglaterra, John Constable (El carro de heno, 1821) observa el paisaje natural y J. M. W. Turner (Lluvia, vapor y velocidad, 1844) disuelve la forma en luz y atmósfera."
        },
        {
          title: "2. Maestros y obras del Realismo",
          text: "Gustave Courbet lidera el movimiento defendiendo una pintura «que no miente» en El entierro de Ornans y El taller del pintor (1854–1855, alegoría real de la sociedad y el oficio pictórico en formato monumental); Jean-François Millet dignifica la labor rural (El Ángelus, Las espigadoras); Honoré Daumier retrata con mordacidad la vida urbana y obrera (El vagón de tercera clase, La lavandera); y en España destacan Ramón Martí Alsina y el paisajista Carlos de Haes."
        },
        {
          title: "3. Maestros y obras del Impresionismo y apertura al Postimpresionismo",
          text: "Precursor decisivo es Édouard Manet (Almuerzo sobre la hierba, 1863; Olympia; El bar del Folies-Bergère). El núcleo impresionista reúne a Claude Monet (Impresión, sol naciente y sus series de la Estación de Saint-Lazare, la Catedral de Ruan y los Nenúfares), Pierre-Auguste Renoir (Baile en el Moulin de la Galette), Edgar Degas (movimiento, interiores y encuadres fotográficos en bailarinas y cafés), Camille Pissarro, Alfred Sisley, y el protagonismo esencial de Berthe Morisot y Mary Cassatt (escenas domésticas y maternales de sutil influencia japonesa como Niños jugando con gato). Tras 1886, el puntillismo de Seurat y el Postimpresionismo de Cézanne, Van Gogh, Gauguin y Munch abrirán directamente las puertas a las vanguardias del siglo XX."
        }
      ],
      conclusion: "El siglo XIX completó la liberación definitiva del artista respecto a las reglas académicas y desplazó el objetivo de la pintura desde la imitación fija del mundo hacia la exploración autónoma de la luz, el color y la subjetividad."
    },
    examChecklist: [
      "Contextualizar en las revoluciones burguesas, la industrialización, la fotografía (1839), el Salón de París y el papel precursor de Goya (El tres de mayo).",
      "Definir con claridad Romanticismo (sentimiento, color, paisaje sublime), Realismo (objetividad social tras 1848) e Impresionismo (plein air, Chevreul, sombras coloreadas, mezcla óptica, ukiyo-e).",
      "Analizar obras clave del canon PAU: El caminante sobre el mar de nubes, El taller del pintor, Impresión, sol naciente y Niños jugando con gato (Mary Cassatt).",
      "Cerrar conectando la crisis de 1886 con el Postimpresionismo (Cézanne, Van Gogh, Munch) y las vanguardias."
    ]
  },
  {
    id: "tema8",
    code: "Tema PAU 8",
    official: true,
    title: "Vanguardias artísticas: fauvismo, cubismo, surrealismo, dadaísmo y expresionismo",
    chronology: "Primera mitad del siglo XX (1905 – 1945)",
    periodId: "vanguardias-moderna",
    examPrompt: "A partir de la imagen propuesta (Guernica, La fuente de Duchamp o El grito de Munch), analiza la ruptura vanguardista del siglo XX a través del expresionismo, el fauvismo, el cubismo, el dadaísmo y el surrealismo.",
    linkedWorkIds: ["guernica", "la_fuente_duchamp", "el_grito", "joven_mandolina", "mesa_musico_gris", "dos_fridas"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: crisis de la modernidad y ruptura con la mímesis (1,50 puntos)",
      paragraphs: [
        "El siglo XX se inaugura con una quiebra radical de los modelos de representación visual vigentes desde el Renacimiento. La crisis de la conciencia europea —que estalla con brutalidad en la Primera Guerra Mundial (1914–1918) y se agudiza en el periodo de entreguerras—, sumada al impacto de la fotografía y el cine (que asumen la función documental de registrar la apariencia visible), la teoría de la relatividad y el psicoanálisis de Sigmund Freud, invalida definitivamente el principio tradicional de la mímesis.",
        "El arte deja de concebirse como una ventana ilusionista que imita la realidad exterior para construirse como una realidad visual y conceptual autónoma mediante la deconstrucción espacial, la emancipación del color, la expresión subjetiva, la provocación antiartística y la exploración del inconsciente. Esta revolución se articula mediante la sucesión vertiginosa de los ismos o vanguardias históricas, que redefinen tanto la obra de arte como el papel activo del espectador."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: rasgos formales y propuestas de los cinco grandes ismos (1,00 punto)",
      subsections: [
        {
          title: "1. Expresionismo (desde 1905): subjetividad angustiada y deformación",
          text: "Anteponiendo la vivencia interior y la tensión emocional al mundo objetivo, el expresionismo canaliza la angustia existencial y la alienación urbana prebélica mediante la distorsión anatómica, la angulosidad de las líneas y paletas cromáticas ácidas y antinaturales. Su referente precursor absoluto es El grito (1893) de Edvard Munch, donde el paisaje ondula en sintonía con el pánico del protagonista. En Alemania se articula en dos colectivos clave: Die Brücke (Dresde, 1905; Ernst Ludwig Kirchner, Karl Schmidt-Rottluff) y Der Blaue Reiter (Múnich, 1911; Vasili Kandinski y Franz Marc), que abrirá la vía hacia la abstracción lírica."
        },
        {
          title: "2. Fauvismo (París, 1905): emancipación absoluta del color",
          text: "Irrumpe en el Salón de Otoño de París de 1905 (donde el crítico Louis Vauxcelles los bautiza como fauves, «fieras») con Henri Matisse, André Derain y Maurice de Vlaminck. Emancipa completamente el color respecto al referente real aplicándolo puro, plano, saturado y con pincelada directa sin claroscuro tradicional. A diferencia del desgarro alemán, el fauvismo persigue un equilibrio sensorial, lírico y luminoso construido mediante contrastes de colores complementarios y arabescos lineales (La alegría de vivir, La raya verde de Matisse)."
        },
        {
          title: "3. Cubismo (desde 1907): deconstrucción espacial y simultaneidad",
          text: "Iniciado en 1907 por Pablo Picasso (Las señoritas de Aviñón) junto a Georges Braque y Juan Gris, destruye la perspectiva monocular renacentista sustituyéndola por la representación simultánea de múltiples puntos de vista sobre la superficie bidimensional. Atraviesa dos grandes fases: el cubismo analítico (1909–1912), de facetado geométrico hermético y austeridad monocroma en ocres y grises (La joven de la mandolina de Picasso, 1910), y el cubismo sintético (1912–1914), que recupera planos amplios, color vivo y materiales reales adheridos mediante el collage o papier collé (La mesa del músico de Juan Gris, 1914)."
        },
        {
          title: "4. Dadaísmo (Zúrich y Nueva York, 1916): rebelión nihilista y ready-made",
          text: "Nacido en el Cabaret Voltaire de Zúrich en 1916 (Tristan Tzara, Hugo Ball, Jean Arp) como protesta radical contra la barbarie de la Gran Guerra y la lógica burguesa, el dadaísmo exalta el azar, el absurdo y el antiarte. En Nueva York, Marcel Duchamp revoluciona para siempre la teoría del arte con el ready-made u objeto industrial encontrado: en La fuente (1917), un urinario de porcelana invertido y firmado «R. Mutt» demuestra que la obra de arte nace de la elección conceptual y del contexto institucional, y no de la destreza retiniana o artesanal."
        },
        {
          title: "5. Surrealismo (París, 1924): liberación del inconsciente y territorio del sueño",
          text: "Fundado por André Breton en el Manifiesto Surrealista de 1924 bajo el influjo del psicoanálisis freudiano, persigue liberar el pensamiento del control de la razón y de la moral burguesa mediante el automatismo psíquico y el mundo onírico. Se bifurca en dos vertientes: el surrealismo abstracto o automatista (Joan Miró, André Masson) y el surrealismo figurativo u onírico, que emplea una técnica minuciosa de precisión académica para representar asociaciones imposibles e inquietantes (Salvador Dalí, René Magritte, Max Ernst), dialogando con la poética simbólica e identitaria de Frida Kahlo (Las dos Fridas, 1939)."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: síntesis monumental y proyección contemporánea (0,50 puntos)",
      subsections: [
        {
          title: "1. Guernica (1937) como síntesis política y formal de la vanguardia",
          text: "Encargado por el Gobierno de la Segunda República Española para el Pabellón de España en la Exposición Internacional de París tras el bombardeo de la villa vasca (26 de abril de 1937), el Guernica de Pablo Picasso (Museo Reina Sofía) fusiona la fragmentación espacial y simultaneidad cubista con la deformación patética expresionista y un simbolismo de eco surrealista. Su monumental composición en tríptico y pirámide central, ejecutada en estricta grisalla de blancos, negros y grises (evocando la prensa fotográfica), universaliza el horror de la guerra mediante arquetipos como el toro, el caballo herido, la madre con el hijo muerto y el guerrero caído."
        },
        {
          title: "2. Proyección hacia el arte de la segunda mitad del siglo XX y siglo XXI",
          text: "Las cinco grandes vanguardias históricas demolieron el canon académico y abrieron todas las vías del arte posterior: la abstracción gestual del dripping de Jackson Pollock (Composición 1), la ironía hacia la cultura de masas heredera del ready-made en el Pop Art de Andy Warhol (Marilyn), el arte conceptual, el Land Art (Robert Smithson), la performance (Marina Abramović) y el videoarte (Bill Viola)."
        }
      ],
      conclusion: "Al sustituir la imitación mimética por la libertad formal, emocional y conceptual, las vanguardias históricas fundaron el lenguaje plural y crítico del arte contemporáneo."
    },
    examChecklist: [
      "Explicar las causas de la ruptura con la mímesis: Primera Guerra Mundial, fotografía y cine, relatividad y psicoanálisis de Freud.",
      "Definir con precisión técnica los cinco ismos exigidos en el enunciado: expresionismo (Munch, Die Brücke, Der Blaue Reiter), fauvismo (Matisse), cubismo analítico y sintético (Picasso, Braque, Juan Gris), dadaísmo (Tzara, Duchamp y ready-made) y surrealismo (Breton, Miró, Dalí, Magritte, Frida Kahlo).",
      "Analizar las tres obras vinculadas oficiales: El grito (1893), La fuente (1917) y Guernica (1937).",
      "Relacionar brevemente las vanguardias históricas con las segundas vanguardias de posguerra (Pollock, Warhol)."
    ]
  },
  // --- 4 Temas complementarios del temario PAU (carpeta "1. Temas de la PAU" de currículo oficial PAU de la Región de Murcia) ---
  {
    id: "comp_griega",
    code: "Tema complementario A",
    official: false,
    title: "La escultura griega del periodo clásico",
    chronology: "Siglos V – IV a. C.",
    periodId: "griego",
    examPrompt: "Desarrolla la evolución, el concepto de belleza (kalokagathia), los principios técnicos (contraposto, canon, paños mojados) y los grandes maestros de la escultura griega clásica.",
    linkedWorkIds: ["doriforo", "laocoonte"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto histórico y concepto de belleza (1,50 puntos)",
      paragraphs: [
        "La escultura griega clásica (siglos V y IV a. C.) cristaliza una concepción plástica del ser humano fundada en la razón, el equilibrio y el naturalismo idealizado. En el siglo V a. C., tras la victoria sobre Persia en las Guerras Médicas, la Atenas democrática de Pericles consagra un humanismo antropocéntrico («el hombre es la medida de todas las cosas»); en el siglo IV a. C., tras el trauma de la Guerra del Peloponeso y el ascenso de Macedonia, el foco colectivo cede ante una sensibilidad más individualista, íntima y emotiva.",
        "Los escultores griegos no copiaban imperfecciones individuales, sino que perseguían el arquetipo ideal de belleza unido a la virtud cívica (kalokagathia). Superados el bloque rígido, la frontalidad egipcia y la sonrisa arcaica de los kuroi y korai, el estilo severo (480–450 a. C.: Efebo de Critios, Auriga de Delfos, Bronces de Riace) inaugura la conquista orgánica del cuerpo humano en movimiento."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: materiales, contraposto, canon y transición del ethos al pathos (1,00 punto)",
      subsections: [
        {
          title: "1. Materiales y técnicas escultóricas",
          text: "Se trabajaron el mármol blanco (Paros y Pentélico), la fundición en bronce hueco a la cera perdida —preferida por los maestros para abrir brazos y piernas al espacio sin puntales de apoyo, que luego añadieron los copistas romanos en mármol— y la técnica crisoelefantina (placas de marfil y oro sobre alma de madera) reservada a las grandes imágenes de culto."
        },
        {
          title: "2. Contrapposto, diartrosis y canon de proporciones",
          text: "Policleto de Argos rompió la simetría arcaica mediante el contraposto (pierna de apoyo tensa frente a pierna libre flexionada, provocando inclinación compensada de caderas y hombros en suave ritmo en «S») y la diartrosis (nítida articulación anatómica de pectorales, arco torácico e ingles). En su tratado Canon fijó la proporción ideal de siete cabezas (Doríforo), estilizada un siglo después por Lisipo a ocho cabezas (Apoxiomeno)."
        },
        {
          title: "3. Ethos frente a pathos y técnica de los paños mojados",
          text: "El siglo V a. C. privilegia el ethos: rostros serenos, simétricos e impasibles (nariz griega) que dominan las pasiones incluso en el esfuerzo atlético. Fidias desarrolló además los «paños mojados» (vestiduras finas adheridas al cuerpo que revelan la anatomía femenina con vibrante claroscuro). En el siglo IV a. C. irrumpe el pathos: expresión emotiva, nostalgia, sensualidad y dramatismo que anuncian el helenismo."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: fases evolutivas y grandes maestros (0,50 puntos)",
      subsections: [
        {
          title: "1. Clasicismo temprano y pleno (siglo V a. C.): Mirón, Policleto y Fidias",
          text: "Mirón capta el instante fugaz de máxima torsión en el Discóbolo (c. 450 a. C.). Policleto fija el arquetipo atlético masculino en el Doríforo (c. 440 a. C.) y el Diadúmeno. Fidias dirige la escultura del Partenón (metopas, friso de las Panateneas y frontones con paños mojados) y crea las colosales estatuas crisoelefantinas de Atenea Pártenos y Zeus en Olimpia."
        },
        {
          title: "2. Clasicismo tardío (siglo IV a. C.): Praxíteles, Escopas y Lisipo",
          text: "Praxíteles humaniza a los dioses con suavidad marmórea y la curva praxiteliana en el Hermes con Dioniso y la Afrodita de Cnido (primer desnudo femenino monumental). Escopas introduce torsiones crispadas y dolor trágico (Ménade furiosa, Mausoleo de Halicarnaso). Lisipo conquista la multiplicidad de puntos de vista y el canon de ocho cabezas en el Apoxiomeno y los retratos de Alejandro Magno, abriendo paso al patetismo helenístico (Laocoonte y sus hijos)."
        }
      ],
      conclusion: "El ideal anatómico y compositivo de la escultura griega clásica constituyó el canon normativo de Roma, del Renacimiento (Donatello, Miguel Ángel) y del Neoclasicismo (Canova)."
    },
    examChecklist: [
      "Relacionar el clasicismo con la Atenas de Pericles, la kalokagathia y la evolución del ethos (s. V) al pathos (s. IV).",
      "Definir con precisión técnica el bronce a la cera perdida, el contraposto, la diartrosis, los cánones de 7 y 8 cabezas y los paños mojados.",
      "Recorrer los 6 grandes maestros: Mirón, Policleto, Fidias, Praxíteles, Escopas y Lisipo con sus obras maestras."
    ]
  },
  {
    id: "comp_romana",
    code: "Tema complementario B",
    official: false,
    title: "La escultura romana: el retrato y el relieve histórico",
    chronology: "Siglos II a. C. – IV d. C.",
    periodId: "romano",
    examPrompt: "Analiza la originalidad de la escultura romana a través de sus dos grandes géneros propios: la evolución del retrato (del realismo republicano al hieratismo tardoimperial) y el relieve histórico narrativo.",
    linkedWorkIds: ["augusto_prima_porta", "columna_trajano"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: raíces etrusco-republicanas e influjo helenístico (1,50 puntos)",
      paragraphs: [
        "La originalidad de la escultura romana reside en dos géneros profundamente ligados a su mentalidad pragmática, cívica y propagandística: el retrato fisonómico individualizado y el relieve histórico narrativo continuo. Frente al idealismo arquetípico griego, Roma subordinó la escultura a la memoria familiar y a la exaltación política del Senado y del emperador.",
        "Esta plástica nace de la síntesis dialéctica entre dos tradiciones: por un lado, el culto funerario itálico-etrusco a los antepasados —el ius imaginum patricio que permitía moldear máscaras mortuorias en cera (imagines maiorum) de implacable fidelidad para exaltar la gravitas, dignitas y pietas del linaje—; por otro, la asimilación de la belleza ideal y el virtuosismo marmóreo griego tras la conquista del mundo helenístico en el siglo II a. C."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: tipologías y evolución del retrato romano (1,00 punto)",
      subsections: [
        {
          title: "1. Tipologías estatuarias",
          text: "Según la función cívica, militar o religiosa, el retrato corporal adopta cuatro tipologías: togado (con toga civil o capite velato como pontífice), toracato (con coraza militar lorica y paludamentum como comandante victorioso), apoteósico o divinizado (torso desnudo con atributos divinos) y ecuestre en bronce (el emperador como pacificador)."
        },
        {
          title: "2. Cinco etapas estilísticas del retrato",
          text: "1) Retrato republicano (siglos II–I a. C.): verismo descarnado con arrugas y rasgos seniles (Togado Barberini, Pompeyo, Cicerón). 2) Clasicismo augusteo y julio-claudio (siglo I d. C.): idealización propagandística juvenil inspirada en Policleto (Augusto de Prima Porta y Augusto de Vía Labicana). 3) Realismo flavio (fines siglo I d. C.): retorno al realismo directo en varones (Vespasiano) y virtuosismo del trépano en altos peinados femeninos. 4) Helenismo antonino (siglo II d. C.): moda de la barba filosófica desde Adriano, pupilas e iris grabados a cincel que ahondan la mirada y culminación en el Retrato ecuestre de Marco Aurelio (c. 176 d. C.). 5) Crisis del siglo III y Bajo Imperio (siglos III–IV d. C.): tensión expresionista en Caracalla y progresiva geometrización hierática y ojos desorbitados en el Coloso de Constantino, umbral de la estética medieval."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: el relieve histórico narrativo continuo y sus monumentos cumbre (0,50 puntos)",
      subsections: [
        {
          title: "1. Rasgos del relieve histórico",
          text: "Concebido como crónica visual pública en piedra de victorias y ceremonias, desarrolla la narración continua (un relato ininterrumpido donde los protagonistas reaparecen sin divisiones) y la perspectiva pictórica combinando altorrelieve en primer término con medio y bajorrelieve en los fondos arquitectónicos y paisajísticos."
        },
        {
          title: "2. Obras maestras del relieve histórico",
          text: "Destacan cuatro hitos: el Ara Pacis Augustae (13–9 a. C., solemne procesión de la familia imperial combinando serenidad fidiaca y retratos reales); los relieves del Arco de Tito (c. 81 d. C., saqueo del Templo de Jerusalén con la Menorá y gran ilusión espacial cóncava); la Columna de Trajano (113 d. C., Apolodoro de Damasco: cinta helicoidal de 200 m y más de 2.500 figuras narrando las guerras dacias con rigor enciclopédico); y el Arco de Constantino (315 d. C.), donde los nuevos frisos planos, simétricos y de perspectiva jerárquica anuncian la ruptura con el naturalismo clásico."
        }
      ],
      conclusion: "El retrato y el relieve histórico romanos fundaron la tradición occidental de la memoria cívica y el análisis psicológico individual, reavivada por Donatello en el Renacimiento y perpetuada hasta la escultura conmemorativa moderna."
    },
    examChecklist: [
      "Explicar el origen del realismo romano (ius imaginum, imagines maiorum) frente a la idealización helenística.",
      "Enumerar las 4 tipologías (togado, toracato, apoteósico, ecuestre) y las 5 etapas del retrato desde la República hasta Constantino.",
      "Definir narración continua y analizar Ara Pacis, Arco de Tito, Columna de Trajano y Arco de Constantino."
    ]
  },
  {
    id: "comp_romanico_fig",
    code: "Tema complementario C",
    official: false,
    title: "Artes figurativas románicas: aspectos formales e iconográficos",
    chronology: "Siglos XI – XII",
    periodId: "romanico",
    examPrompt: "Explica la función teológica y didáctica (Biblia pauperum), las leyes formales y los grandes programas iconográficos de la escultura y la pintura románicas.",
    linkedWorkIds: ["san_clemente_tahull"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: cosmovisión teocéntrica y Biblia de los pobres (1,50 puntos)",
      paragraphs: [
        "La escultura monumental en piedra, la talla exenta en madera policromada, la pintura mural al fresco y los frontales sobre tabla del Románico (siglos XI–XII) responden de manera integral a la mentalidad teocéntrica de la Europa feudal. Ante una sociedad mayoritariamente analfabeta, las imágenes no buscan el deleite estético sino la instrucción dogmática y moral: siguiendo la sentencia de San Gregorio Magno, las artes figurativas operan como la Biblia de los pobres (Biblia pauperum) y cumplen además una función anagógica —elevar el espíritu hacia lo divino a través de signos visibles.",
        "Este propósito teológico explica el rechazo deliberado del naturalismo clásico: considerado el mundo material como fugaz y corruptible, el artífice románico prescinde de la anatomía proporcionada y de la perspectiva espacial para forjar un lenguaje simbólico, abstracto, atemporal y universalmente comprensible."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: leyes formales, composición y lenguaje plástico (1,00 punto)",
      subsections: [
        {
          title: "1. Ley de adaptación al marco y horror vacui",
          text: "Las figuras se subordinan por completo a la arquitectura (ley del marco formulada por Henri Focillon), estirándose, encogiéndose o plegándose para ajustarse a tímpanos, arquivoltas, jambas y capiteles, saturando cada espacio libre (horror vacui)."
        },
        {
          title: "2. Antinaturalismo, geometrización y perspectiva jerárquica",
          text: "Los cuerpos se reducen a esquemas geométricos bidimensionales cubiertos de pliegues concéntricos sobre fondos planos o divididos en bandas cromáticas sin profundidad. El tamaño de las figuras depende de su rango teológico (perspectiva jerárquica): Cristo colosal, ángeles y apóstoles medianos y mortales diminutos."
        },
        {
          title: "3. Hieratismo, primacía de la línea y simbolismo cromático",
          text: "Domina la frontalidad solemne, la inmovilidad hierática y la mirada penetrante de grandes ojos almendrados. En pintura al fresco y tabla manda el dibujo de contorno grueso y negro rellenado con colores planos puros sin claroscuro ni sombras, dotados de sentido simbólico (azul celeste, rojo sacrificio, blanco pureza, dorado divinidad)."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: programas iconográficos y obras maestras (0,50 puntos)",
      subsections: [
        {
          title: "1. Repertorio iconográfico canónico",
          text: "Cuatro grandes temas estructuran el templo: 1) La Teofanía o Cristo en Majestad (Maiestas Domini / Pantocrátor) en ábsides y tímpanos, entronizado dentro de la mandorla mística, bendiciendo con el Libro de la Vida (Ego sum lux mundi) y rodeado del Tetramorfos (Ángel de San Mateo, León de San Marcos, Toro de San Lucas y Águila de San Juan); 2) El Juicio Final en portadas occidentales con la psicostasis de San Miguel, los bienaventurados, el infierno y los Veinticuatro Ancianos del Apocalipsis; 3) La Virgen como Sedes Sapientiae (Trono de la Sabiduría) frontal y sin afectividad maternal; y 4) El bestiario fantástico moralizante en capiteles claustrales."
        },
        {
          title: "2. Obras maestras de la pintura y escultura románicas",
          text: "En pintura mural brillan el Ábside de San Clemente de Tahüll (Maestro de Tahüll, 1123, MNAC), cumbre de fuerza expresiva y geometrización cromática, y las bóvedas narrativas y Calendario Agrícola del Panteón de los Reyes de San Isidoro de León (c. 1160). En escultura sobresalen los tímpanos franceses de Conques y Moissac, los relieves de los machones del claustro de Santo Domingo de Silos, la Portada de las Platerías y la transición final hacia el naturalismo gótico en el Pórtico de la Gloria de Santiago (Maestro Mateo, 1188)."
        }
      ],
      conclusion: "El lenguaje sintético, abstracto y simbólico del Románico logró una eficacia comunicativa sobrecogedora, reivindicada en el siglo XX por maestros vanguardistas como Picasso."
    },
    examChecklist: [
      "Explicar la función de Biblia pauperum (San Gregorio Magno) y el rechazo consciente del naturalismo.",
      "Citar y definir ley del marco, horror vacui, perspectiva jerárquica, hieratismo, línea de contorno y colores planos simbólicos.",
      "Describir Pantocrátor en mandorla + Tetramorfos, Juicio Final, Sedes Sapientiae y bestiario claustral.",
      "Analizar San Clemente de Tahüll, San Isidoro de León, Silos y el Pórtico de la Gloria."
    ]
  },
  {
    id: "comp_islamico",
    code: "Tema complementario D",
    official: false,
    title: "El arte islámico en España",
    chronology: "Siglos VIII – XV (al-Ándalus)",
    periodId: "islamico-mudejar",
    examPrompt: "Desarrolla el contexto histórico de al-Ándalus, el fundamento religioso (aniconismo), las características constructivas y ornamentales, y la evolución de la arquitectura islámica en España (Córdoba, Sevilla, Murcia y Granada).",
    linkedWorkIds: ["mezquita_cordoba", "mezquita_cordoba_planta", "patio_leones", "flautista_santa_clara"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: etapas históricas de al-Ándalus y fundamentos del Islam (1,50 puntos)",
      paragraphs: [
        "Entre 711 y 1492, el arte hispanomusulmán actuó como puente cultural entre Oriente y Occidente a lo largo de seis etapas: Emirato dependiente (711–756), Emirato independiente omeya (756–929), Califato de Córdoba (929–1031), Reinos de Taifas (siglo XI–XII, incluyendo el esplendor murciano de Ibn Mardanis), imperios norteafricanos almorávide y almohade (1086–1238) y Reino Nazarí de Granada (1238–1492).",
        "Estéticamente responde al monoteísmo absoluto del Corán: el aniconismo proscribe la representación humana y animal en espacios religiosos para evitar la idolatría, canalizando la creación hacia la arquitectura, la caligrafía y la abstracción geométrica y vegetal. Asimismo, la conciencia de la fugacidad terrenal frente a la eternidad de Alá («No hay más vencedor que Alá») impulsa el uso de materiales humildes revestidos en el interior con un esplendor ornamental que evoca el Paraíso coránico."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: materiales, arquerías, cubiertas y ornamentación (1,00 punto)",
      subsections: [
        {
          title: "1. Materiales, contraste exterior/interior y soportes",
          text: "Predominan ladrillo, tapial, mampostería, yeso, madera y cerámica vidriada (alicatados), reservando la riqueza decorativa para interiores cerrados tras fachadas sobrias. Los soportes evolucionan desde fustes y capiteles romanos y visigodos reutilizados al capitel califal de avispero, el almohade de pencas y el estilizado capitel nazarí."
        },
        {
          title: "2. Variedad de arcos y sistemas de cubierta",
          text: "El arco alcanza una riqueza incomparable: arco de herradura califal (cerrado a 1/2 del radio) enmarcado en alfiz, arco túmido, arcos polilobulados, mixtilíneos, arquerías superpuestas con dovelas bícromas (piedra y ladrillo) y paños almohades de sebka. En cubiertas destacan los artesonados de madera de par y nudillo, las bóvedas califales de nervios que no se cruzan en el centro (Córdoba) y las bóvedas nazaríes de mocárabes en yeso que desmaterializan la luz."
        },
        {
          title: "3. Ornamentación (horror vacui), agua y jardín",
          text: "Los muros interiores se cubren íntegramente con epigrafía (cúfica geométrica y nasjí cursiva), ataurique vegetal estilizado y lacería geométrica estrellada. En los palacios, el agua (albercas reflectantes, fuentes y acequias) y la vegetación funcionan como elementos arquitectónicos esenciales que duplican el espacio y generan frescor y serenidad sensorial."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: tipologías (mezquita y palacio) y evolución monumental (0,50 puntos)",
      subsections: [
        {
          title: "1. La mezquita y el palacio fortificado",
          text: "La mezquita (masjid) se organiza en sahn o patio porticado con fuente de abluciones (sabil) y alminar, y haram o sala de oración hipóstila orientada hacia el muro de la quibla, presidido por el nicho del mihrab, la macsura reservada al califa y el púlpito o mimbar. El palacio combina alcázar defensivo, sede gubernamental y patios residenciales ajardinados."
        },
        {
          title: "2. Evolución monumental: Córdoba, Taifas/Murcia, Sevilla y Granada",
          text: "1) Periodo califal: la Mezquita de Córdoba (Abderramán I, Abderramán II, Alhakén II —con su espléndida macsura, cúpulas de nervios califales y mihrab de mosaicos bizantinos— y Almanzor) y la ciudad palatina de Madinat al-Zahra. 2) Periodo Taifa y mardanisí: palacio de la Aljafería de Zaragoza y el extraordinario foco palatino murciano del siglo XII (Castillejo de Monteagudo y alcázar de Santa Clara la Real, donde destaca la rara pintura figurativa cortesana de La flautista). 3) Periodo almohade: sobriedad geométrica y ladrillo en la Giralda (Ahmad ben Baso, paños de sebka) y la Torre del Oro de Sevilla. 4) Periodo nazarí: la Alhambra de Granada y el Generalife (Palacio de Comares con el Patio de los Arrayanes y Palacio de los Leones con sus 124 columnas, fuente hidráulica y cúpulas de mocárabes de Dos Hermanas y Abencerrajes)."
        }
      ],
      conclusion: "El legado técnico y ornamental andalusí sobrevivió tras la Reconquista en el arte mudéjar —manifestación exclusiva de la península ibérica que fundió ladrillo, yesería, cerámica y carpintería islámica con tipologías cristianas."
    },
    examChecklist: [
      "Contextualizar las etapas de al-Ándalus (711–1492), el aniconismo y la metáfora del Paraíso coránico.",
      "Explicar arco de herradura califal con alfiz, doble arquería bícroma, sebka, bóveda califal de nervios, mocárabes y los 3 registros decorativos (epigrafía, ataurique, lacería).",
      "Detallar las partes de la mezquita (sahn, alminar, haram, quibla, mihrab, macsura, mimbar).",
      "Analizar Mezquita de Córdoba, foco murciano de Santa Clara la Real (La flautista), Giralda y Alhambra (Patio de los Leones)."
    ]
  }
];
