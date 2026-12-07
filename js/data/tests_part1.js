// Banco de preguntas tipo test PAU — Parte 1 (7 primeros periodos × 20 preguntas = 140 preguntas)
// Ortotipografía estricta: sentence case y minúscula tras dos puntos salvo nombre propio

export const QUIZ_PART_1 = [
  // ==================== 1. ARTE GRIEGO (20 preguntas) ====================
  {
    id: "gri-01",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué función arquitectónica cumplen los refinamientos ópticos aplicados por Ictino y Calícrates en el Partenón de Atenas?",
    options: [
      "Corregir las deformaciones perceptivas del ojo humano mediante curvatura del estilóbato, éntasis e inclinación de las columnas",
      "Facilitar la evacuación del agua de lluvia únicamente desde la naos interior hacia el opistodomo",
      "Abaratar el coste del mármol del Pentélico reduciendo el espesor de los tambores centrales",
      "Permitir el apoyo posterior de una bóveda de cañón sobre la cella central"
    ],
    correctIndex: 0,
    explanation: "Los refinamientos ópticos (curvatura convexa del estilóbato, éntasis, mayor grosor de columnas angulares e inclinación interna) compensan las ilusiones visuales causadas por la distancia y la luz solar para que el templo parezca perfectamente rectilíneo y armónico."
  },
  {
    id: "gri-02",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué elementos definen inequívocamente al orden dórico griego clásico?",
    options: [
      "Basa ática moldurada, capitel de volutas y friso corrido sin divisiones",
      "Columna sin basa, fuste estriado en arista viva con éntasis, capitel de equino y ábaco y friso de triglifos y metopas",
      "Capitel en campana con doble fila de hojas de acanto y caulículos sobre plinto",
      "Arco de medio punto apoyado directamente sobre pilares cruciformes con cimacio"
    ],
    correctIndex: 1,
    explanation: "El orden dórico arranca directamente desde el estilóbato (sin basa), presenta fuste acanalado en arista viva, capitel geométrico (collarino, equino y ábaco), arquitrabe liso y friso alterno de triglifos y metopas."
  },
  {
    id: "gri-03",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Cuál es la función religiosa esencial de la naos o cella en un templo griego clásico?",
    options: [
      "Reunir en su interior a toda la asamblea ciudadana durante los sacrificios públicos",
      "Albergar la estatua de culto de la divinidad (agalma) como morada del dios, mientras los rituales se celebraban en el altar exterior",
      "Servir de archivo municipal de leyes y tribunal de justicia de la polis",
      "Funcionar como sepulcro dinástico para los arcontes fallecidos de Atenas"
    ],
    correctIndex: 1,
    explanation: "El templo griego no era un espacio de reunión congregacional como la iglesia cristiana: la naos guardaba la estatua divina (como la Atenea Partenos de Fidias) y los fieles participaban en sacrificios y procesiones en el témenos y el altar exterior."
  },
  {
    id: "gri-04",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "Según la disposición de sus columnas exteriores, ¿cómo se clasifica en planta el Partenón de Atenas?",
    options: [
      "Monóptero circular con cubierta cupulada y óculo cenital",
      "In antis con únicamente dos columnas entre las prolongaciones de los muros",
      "Períptero, octástilo (ocho columnas en cada frente) y anfipróstilo interior",
      "Pseudoperíptero sobre alto podio romano con escalinata únicamente frontal"
    ],
    correctIndex: 2,
    explanation: "El Partenón (447–432 a. C.) es excepcionalmente octástilo (8 × 17 columnas, frente al canon hexástilo habitual), períptero (rodeado por un peristilo completo) y cuenta con pórticos interiores hexástilos en ambos extremos."
  },
  {
    id: "gri-05",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Por qué presenta el Erecteion de la Acrópolis de Atenas una planta irregular y asimétrica a distintos niveles?",
    options: [
      "Por un error de cálculo de Mnesicles al reutilizar columnas procedentes de un templo arcaico",
      "Para adaptarse al desnivel del terreno y reunir bajo un mismo edificio varios cultos sagrados (Atenea Polias, Poseidón-Erecteo y el olivo sagrado)",
      "Porque fue concebido como una fortaleza militar y posteriormente transformado en santuario",
      "Para imitar la planta axial simétrica de los templos hipóstilos egipcios"
    ],
    correctIndex: 1,
    explanation: "El Erecteion (421–406 a. C.) salva un desnivel de unos tres metros y articula santuarios dedicados a Atenea Polias, Poseidón-Erecteo y las tumbas míticas de Cécrope y Erecteo, culminando en la tribuna jónica de las Cariátides."
  },
  {
    id: "gri-06",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué papel desempeñan las Cariátides en el pórtico meridional del Erecteion?",
    options: [
      "Son relieves decorativos empotrados en el friso continuo sin función tectónica",
      "Actúan como soportes arquitectónicos escultóricos (columnas con forma femenina) que sustentan un entablamento jónico aligerado",
      "Representan a las diosas olímpicas sentadas en el frontón occidental",
      "Son estatuas exentas colocadas en el exterior para delimitar el altar de los sacrificios"
    ],
    correctIndex: 1,
    explanation: "Las seis Cariátides sustituyen a las columnas sosteniendo el entablamento jónico (reducido al arquitrabe y cornisa sin friso para aligerar visualmente la carga), resolviendo con elegancia el peso mediante el contraposto y los pliegues verticales de sus peplos."
  },
  {
    id: "gri-07",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué innovación teórica y formal materializa Policleto en el Doríforo (c. 450–440 a. C.)?",
    options: [
      "El canon de siete cabezas y el contraposto basado en el principio de symmetria y ritmo cruzado (quiasmo)",
      "El canon alargado de ocho cabezas y la proyección tridimensional de los brazos hacia el espectador",
      "La curva sinuosa praxiteliana con apoyo lateral en un tronco",
      "La frontalidad rígida arcaica con los brazos pegados al torso y sonrisa eginética"
    ],
    correctIndex: 0,
    explanation: "Policleto plasma en el Doríforo su tratado perdido el Canon: altura total equivalente a siete cabezas y equilibrio dinámico por compensación cruzada (pierna derecha activa y brazo izquierdo tenso frente a pierna izquierda flexionada y brazo derecho relajado)."
  },
  {
    id: "gri-08",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿En qué consiste la técnica escultórica de los «paños mojados» perfeccionada por Fidias y su taller en los frontones del Partenón?",
    options: [
      "En humedecer la arcilla antes de la cocción para obtener una superficie bruñida",
      "En adherir los finos pliegues de las vestiduras al cuerpo femenino como si estuvieran empapados, revelando la anatomía con gran lirismo y claroscuro",
      "En policromar los ropajes exclusivamente con pigmentos acuosos de azul egipcio",
      "En tallar los mantos como bloques rígidos e inexpresivos que ocultan por completo el cuerpo"
    ],
    correctIndex: 1,
    explanation: "En figuras como las diosas del frontón oriental del Partenón, Fidias labra numerosos pliegues menudos y fluidos que se ciñen al cuerpo como tela húmeda, multiplicando los matices de luz y sombra y sugiriendo el volumen anatómico."
  },
  {
    id: "gri-09",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué rasgo escultórico distingue al Laocoonte y sus hijos respecto al Doríforo de Policleto?",
    options: [
      "El dramatismo patético, la composición abierta en diagonal y la torsión anatómica propia del helenismo frente al contraposto sereno clásico",
      "La frontalidad rígida arcaica y la sonrisa eginética propia del siglo VI a. C.",
      "El empleo del bronce fundido a la cera perdida en lugar del mármol tallado",
      "La ausencia total de expresión facial en el rostro del sacerdote troyano"
    ],
    correctIndex: 0,
    explanation: "Tallado por Agesandro, Polidoro y Atenodoro de Rodas, el Laocoonte encarna el pathos helenístico mediante diagonales tensas, anatomía hipermusculada y sufrimiento extremo, en abierta antítesis respecto al ethos sereno del siglo V a. C."
  },
  {
    id: "gri-10",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Cómo transforma Lisipo el canon escultórico clásico en el siglo IV a. C. con obras como el Apoxiomeno?",
    options: [
      "Reduce la proporción a seis cabezas para reforzar la solidez tectónica del atleta",
      "Estiliza la figura a ocho cabezas con cabeza más pequeña y proyecta los brazos hacia adelante rompiendo la visión exclusivamente frontal",
      "Retorna a la simetría geométrica de los kuroi del siglo VI a. C.",
      "Abandona la representación masculina para dedicarse exclusivamente a relieves funerarios"
    ],
    correctIndex: 1,
    explanation: "Lisipo supera el canon de siete cabezas de Policleto al alargar las proporciones a ocho cabezas (cuerpo más esbelto y cabeza menor) e introducir la multiplicidad de puntos de vista, obligando al espectador a rodear la estatua."
  },
  {
    id: "gri-11",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué diferencia esencial caracteriza al orden jónico frente al orden dórico?",
    options: [
      "Carece de basa y utiliza metopas cuadradas separadas por triglifos",
      "Presenta basa moldurada, fuste más esbelto con acanaladuras de arista roma, capitel con volutas laterales, arquitrabe en tres platabandas y friso corrido",
      "Se empleó únicamente en edificios funerarios subterráneos",
      "Sustituye el entablamento horizontal por arcos de herradura"
    ],
    correctIndex: 1,
    explanation: "El orden jónico, nacido en Asia Menor y las islas del Egeo, aporta mayor esbeltez y riqueza ornamental mediante la basa ática, las volutas en espiral del capitel, el arquitrabe escalonado en tres bandas y el friso narrativo continuo."
  },
  {
    id: "gri-12",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué rasgo distingue al teatro griego clásico (como el de Epidauro) del teatro romano posterior?",
    options: [
      "El griego aprovecha la pendiente natural de una colina para el graderío (koilon) que supera el semicírculo en torno a una orchestra circular",
      "El griego se construye siempre sobre terreno llano mediante galerías abovedadas de hormigón",
      "El griego carece de orchestra y presenta una fachada escénica cerrada de tres pisos",
      "El griego tiene planta elíptica cerrada dedicada a combates navales"
    ],
    correctIndex: 0,
    explanation: "El teatro griego se integra orgánicamente en el paisaje aprovechando la ladera natural, posee una orchestra circular para el coro y una skené baja que deja visible el horizonte, a diferencia del edificio exento y cerrado romano."
  },
  {
    id: "gri-13",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué tema escultórico recorría el friso continuo interior de las Panateneas en el muro de la cella del Partenón?",
    options: [
      "La batalla naval de Salamina contra la flota persa de Jerjes",
      "La procesión cívico-religiosa de los ciudadanos atenienses llevando el peplo bordado a la diosa Atenea",
      "Los doce trabajos de Heracles distribuidos en metopas aisladas",
      "El juicio de Paris presidido por Hermes ante las tres diosas"
    ],
    correctIndex: 1,
    explanation: "El friso jónico corrido de 160 metros del muro exterior de la cella representa la procesión de las Grandes Panateneas, exaltando el orgullo democrático de la polis de Pericles ante los dioses olímpicos."
  },
  {
    id: "gri-14",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué rasgo escultórico identifica a la obra de Praxíteles en el clasicismo tardío del siglo IV a. C.?",
    options: [
      "La tensión violenta de diagonales abiertas propia de la escuela de Pérgamo",
      "La «curva praxiteliana» en S, el modelado suave y melancólico (charis) y la introducción del primer desnudo femenino monumental (Afrodita de Cnido)",
      "La rigidez cúbica arcaica con ojos almendrados y cabellera en trenzas geométricas",
      "El retrato verista sin idealización basado en mascarillas de cera"
    ],
    correctIndex: 1,
    explanation: "Praxíteles humaniza a los dioses dotándolos de gracia íntima, superficies pulidas y un acusado balanceo de cadera («curva praxiteliana») que obliga a apoyar el brazo en un soporte externo (Hermes con Dioniso niño, Afrodita de Cnido)."
  },
  {
    id: "gri-15",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué transición escultórica representa el llamado estilo severo (480–450 a. C.), ejemplificado por el Auriga de Delfos o el Discóbolo de Mirón?",
    options: [
      "El paso del hieratismo frontal y la sonrisa arcaica hacia el movimiento contenido, la anatomía naturalista y la gravedad expresiva",
      "El retorno a la esquematización geométrica tras las Guerras del Peloponeso",
      "La sustitución definitiva del mármol y el bronce por madera policromada",
      "La aparición del retrato ecuestre imperial sobre podio"
    ],
    correctIndex: 0,
    explanation: "El estilo severo elimina la sonrisa arcaica, rompe la ley de la frontalidad, introduce el estudio del movimiento en equilibrio inestable (Discóbolo) y domina la fundición en bronce a la cera perdida."
  },
  {
    id: "gri-16",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué rasgo técnico y estético singulariza las pinturas rupestres del techo de los polícromos de la Cueva de Altamira (incluidas como precedente en el canon PAU de Murcia)?",
    options: [
      "El aprovechamiento de los relieves naturales de la roca para dotar de volumen tridimensional a bisontes polícromos en ocres, rojos y negro carbón",
      "La representación narrativa de batallas humanas estilizadas en monocromía negra sobre abrigos al aire libre",
      "El uso de perspectiva lineal geométrica y fondos arquitectónicos pintados al fresco",
      "La aplicación exclusiva de pintura al óleo sobre piedra pulida del Neolítico final"
    ],
    correctIndex: 0,
    explanation: "En el Paleolítico superior magdaleniense (c. 15 000 a. C.), los artistas de Altamira combinaron grabado, sombreado polícromo (carbón y óxidos de hierro) y las protuberancias calcáreas de la bóveda para crear bisontes de asombroso realismo y volumen."
  },
  {
    id: "gri-17",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Cómo se denominan los dos recintos extremos que flanquean la naos en el templo griego clásico?",
    options: [
      "Atrio delantero y ábside semicircular trasero",
      "Pronaos (vestíbulo abierto anterior) y opistodomo (cámara posterior incomunicada que guardaba el tesoro)",
      "Nártex occidental y girola oriental con absidiolos",
      "Sahn descubierto y muro de la qibla con mihrab"
    ],
    correctIndex: 1,
    explanation: "La planta tripartita canónica del templo griego consta de pronaos (pórtico anterior), naos o cella (estancia de la imagen divina) y opistodomo (pórtico o tesoro posterior sin paso directo a la naos)."
  },
  {
    id: "gri-18",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Por qué conocemos el Doríforo de Policleto a través de copias romanas en mármol como la del Museo Arqueológico Nacional de Nápoles?",
    options: [
      "Porque el original griego del siglo V a. C. fue fundido en bronce y se perdió, obligando a los copistas romanos a añadir un puntal o tronco lateral para sostener el mármol",
      "Porque Policleto esculpió la obra en Roma por encargo del emperador Augusto",
      "Porque los griegos prohibieron tallar esculturas en mármol hasta la época helenística",
      "Porque el original se ejecutó en barro cocido sin cocción definitiva"
    ],
    correctIndex: 0,
    explanation: "La mayoría de las grandes estatuas griegas en bronce se fundieron en la Antigüedad tardía o la Edad Media; las copias romanas en mármol reproducen sus proporciones añadiendo soportes (troncos o puntales) innecesarios en el bronce original."
  },
  {
    id: "gri-19",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué escuela escultórica helenística se caracteriza por el dinamismo violento, la anatomía enfática y el dramatismo extremo de obras como el Altar de Zeus en Pérgamo o el Laocoonte?",
    options: [
      "La escuela geométrica de Corinto",
      "Las escuelas de Pérgamo y Rodas, vinculadas al llamado «barroco helenístico»",
      "El taller arcaico de Samos",
      "La escuela neoática de los copistas republicanos"
    ],
    correctIndex: 1,
    explanation: "Pérgamo y Rodas encarnan la vertiente más teatral y patética del helenismo (siglos II–I a. C.), con composiciones diagonales, profundos claroscuros y exaltación emocional."
  },
  {
    id: "gri-20",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué papel cumplía originalmente la policromía en la arquitectura y escultura griegas clásicas?",
    options: [
      "Era inexistente, pues los griegos preferían el mármol completamente blanco como ideal de pureza",
      "Se aplicaba con pigmentos vivos (rojo, azul, ocre y oro) sobre relieves, triglifos, fondos de frontones y detalles escultóricos para facilitar su lectura a distancia",
      "Se limitaba únicamente a las construcciones domésticas de adobe",
      "Fue añadida durante el Renacimiento italiano sobre estatuas desenterradas"
    ],
    correctIndex: 1,
    explanation: "Los análisis arqueométricos confirman que templos y estatuas estaban intensamente policromados: la blancura marmórea que popularizó el Neoclasicismo se debe a la pérdida histórica de los pigmentos originales."
  },

  // ==================== 2. ARTE ROMANO (20 preguntas) ====================
  {
    id: "rom-01",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cómo se organiza la superposición de órdenes clásicos en los cuatro pisos exteriores del Coliseo de Roma?",
    options: [
      "Toscano en el primer piso, jónico en el segundo, corintio en el tercero y pilastras corintias en el cuarto cuerpo macizo",
      "Corintio en el primer piso, dórico en el segundo y salomónico en los dos superiores",
      "Orden dórico griego idéntico en los cuatro niveles sin arcos intermedios",
      "Arcos de herradura en el piso inferior y arbotantes góticos en el superior"
    ],
    correctIndex: 0,
    explanation: "El Anfiteatro Flavio aplica la gradación clásica de solidez visual —toscano abajo, jónico en el segundo cuerpo, corintio en el tercero y muro ciego con pilastras corintias arriba—, subordinando los órdenes griegos a la estructura abovedada romana."
  },
  {
    id: "rom-02",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué rasgo innovador caracteriza al Teatro romano de Cartagena frente al teatro griego tradicional?",
    options: [
      "Combina el apoyo parcial en la ladera con galerías abovedadas de hormigón romano, orchestra semicircular y frente escénico monumental de doble orden",
      "Carece de graderío semicircular y sustituye la escena por un anfiteatro elíptico completo",
      "Se construye exclusivamente en madera desmontable sin mármoles ni inscripciones imperiales",
      "Sitúa el altar de la tríada capitolina fuera de la ciudad para preservar la acústica"
    ],
    correctIndex: 0,
    explanation: "El teatro de Carthago Nova (c. 5–1 a. C.), dedicado a Lucio y Cayo César, reduce la orchestra a semicírculo, cierra el edificio mediante un imponente scaenae frons de doble orden corintio y emplea bóvedas de hormigón en los extremos de la cavea."
  },
  {
    id: "rom-03",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué recursos técnicos hicieron posible levantar la cúpula semiesférica de 43,30 metros de diámetro del Panteón de Roma sin que colapsara?",
    options: [
      "El uso de arbotantes exteriores de piedra caliza y nervios ojivales de acero",
      "El aligeramiento progresivo del hormigón romano (de travertino en la base a piedra pómez arriba), los casetones rehundidos, los arcos de descarga en el tambor y el óculo central abierto",
      "Una estructura ligera de madera recubierta con planchas de plomo pintadas",
      "El empleo de cuatro pechinas bizantinas apoyadas sobre pilares cruciformes"
    ],
    correctIndex: 1,
    explanation: "El Panteón de Adriano (118–125 d. C.) gradúa la densidad de los áridos del opus caementicium, reduce el espesor de la bóveda hacia la cúspide, aligera el peso con cinco anillos de casetones y abre un óculo de 9 metros que actúa como anillo de compresión e iluminación simbólica."
  },
  {
    id: "rom-04",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cuál es la relación geométrica esencial que rige el espacio interior del Panteón de Roma?",
    options: [
      "Una planta basilical de cinco naves con doble ábside opuesto",
      "Una esfera perfecta inscrita en un cilindro: el diámetro de la rotonda (43,30 m) equivale exactamente a su altura total hasta el óculo",
      "Una planta de cruz latina con transepto saliente y girola radial",
      "Un rectángulo áureo estrictamente arquitrabado sin cubierta abovedada"
    ],
    correctIndex: 1,
    explanation: "La rotonda del Panteón iguala altura y diámetro (43,30 m), creando una esfera simbólica que alude a la bóveda celeste y al dominio cósmico de Roma bajo el movimiento de la luz solar procedente del óculo."
  },
  {
    id: "rom-05",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué material constructivo constituyó la gran revolución arquitectónica de Roma, permitiendo grandes espacios interiores abovedados?",
    options: [
      "El sillar de mármol pentélico colocado exclusivamente a hueso sin argamasa",
      "El hormigón romano (opus caementicium), mezcla de cal, agua, áridos y arena volcánica (puzolana) revestida con piedra o ladrillo",
      "El adobe secado al sol reforzado con vigas de cedro",
      "El hierro forjado industrial en celosías remachadas"
    ],
    correctIndex: 1,
    explanation: "El opus caementicium fraguaba formando una masa monolítica de altísima resistencia (incluso bajo el agua gracias a la puzolana), abaratando costes y permitiendo bóvedas de cañón, de arista y cúpulas imposibles en el sistema adintelado griego."
  },
  {
    id: "rom-06",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cómo se construyó el Acueducto de Segovia (finales siglo I – inicios siglo II d. C.) para garantizar su extraordinaria estabilidad a lo largo de casi dos milenios?",
    options: [
      "Mediante sillares de granito del Guadarrama colocados a hueso (sin mortero) en dos pisos de arcos de medio punto con pilares escalonados que reducen su grosor en altura",
      "Con hormigón armado moderno revestido de ladrillo mudéjar",
      "Con arcos apuntados góticos y tirantes metálicos transversales",
      "Mediante arcos de herradura califales con dovelas bícromas de piedra y ladrillo"
    ],
    correctIndex: 0,
    explanation: "El Acueducto de Segovia emplea opus quadratum de grandes bloques de granito unidos sin argamasa por simple equilibrio de pesos y presiones, articulado en doble arquería superpuesta que alcanza los 28,5 metros en la plaza del Azoguejo."
  },
  {
    id: "rom-07",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cuáles son los tres principios teóricos de la arquitectura formulados por Marco Vitruvio Polión en De architectura?",
    options: [
      "Ethos, pathos y symmetria",
      "Firmitas (solidez), utilitas (funcionalidad) y venustas (belleza)",
      "Claritas, proportio y consonantia",
      "Decor, horror vacui y aniconismo"
    ],
    correctIndex: 1,
    explanation: "Vitruvio sintetizó el ideal constructivo romano en la tríada firmitas (resistencia técnica), utilitas (adecuación funcional al uso público) y venustas (armonía estética), base también del tratadismo renacentista."
  },
  {
    id: "rom-08",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cómo se estructuraba el trazado urbanístico ortogonal de una ciudad romana de nueva fundación?",
    options: [
      "En calles laberínticas concéntricas en torno a una alcazaba elevada",
      "Según el modelo del campamento militar (castrum), articulado por dos ejes perpendiculares —cardo maximus (N-S) y decumanus maximus (E-O)— en cuyo cruce se situaba el foro",
      "Mediante una única avenida procesional que conducía directamente al cementerio extramuros",
      "Sin planificación previa, creciendo de manera radial alrededor de la catedral"
    ],
    correctIndex: 1,
    explanation: "El urbanismo hipodámico-romano trazaba una retícula de manzanas regulares (insulae) vertebradas por el cardo y el decumano, concentrando en el foro la vida política, religiosa, judicial y comercial."
  },
  {
    id: "rom-09",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué fusión estilística y función política cumple el retrato de Augusto de Prima Porta (c. 20 a. C.)?",
    options: [
      "Combina el realismo republicano extremo con la deformación expresionista del Bajo Imperio",
      "Funde la proporción clásica y el contraposto del Doríforo de Policleto con la individualización fisonómica romana y un complejo programa propagandístico en la coraza",
      "Representa al emperador como filósofo anciano siguiendo el canon helenístico de Alejandría",
      "Es un relieve funerario plano destinado a una catacumba paleocristiana"
    ],
    correctIndex: 1,
    explanation: "El Augusto toracato toma el contraposto idealizado de Policleto para transmitir autoridad serena e intemporal: alza el brazo en gesto de adlocutio, viste la coraza con la devolución de las insignias partas (Pax Romana) y lleva junto al pie a Cupido sobre un delfín evocando el origen divino de la gens Julia."
  },
  {
    id: "rom-10",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué función conmemorativa, narrativa y funeraria desempeñaba la Columna de Trajano en Roma (113 d. C.)?",
    options: [
      "Sostener el frontón principal de la Basílica Ulpia",
      "Narrar en un friso helicoidal continuo de 200 metros las dos campañas victorio­sas de Trajano en la Dacia y albergar en su pedestal las cenizas del emperador",
      "Servir como torre de vigilancia militar y faro fluvial sobre el Tíber",
      "Sujetar los arcos del acueducto Aqua Claudia a su llegada al Foro"
    ],
    correctIndex: 1,
    explanation: "Proyectada por Apolodoro de Damasco, la columna honorífica de mármol de Carrara despliega más de 2500 figuras en relieve continuo de gran rigor documental y custodió en su basamento la urna funeraria de oro de Trajano."
  },
  {
    id: "rom-11",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cuál es el origen histórico-cultural del verismo descarnado del retrato romano de época republicana?",
    options: [
      "La imitación directa de los kuroi arcaicos griegos",
      "El derecho patricio del ius imaginum y el culto a los antepasados mediante mascarillas funerarias de cera (imagines maiorum) de tradición etrusca",
      "La prohibición senatorial de representar rostros jóvenes antes de los cincuenta años",
      "La influencia directa de los iconos bizantinos de Constantinopla"
    ],
    correctIndex: 1,
    explanation: "El retrato republicano (como el Togado Barberini o el Patricio Torlonia) hereda el realismo de las mascarillas mortuorias etrusco-romanas, valorando las arrugas y rasgos severos como signo de experiencia, gravitas y dignitas."
  },
  {
    id: "rom-12",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué características diferencian al templo romano tradicional (como la Maison Carrée de Nîmes) del templo griego clásico?",
    options: [
      "Se eleva sobre un alto podio con escalinata únicamente en la fachada principal, profundo pórtico frontal y columnas laterales a menudo adosadas al muro (pseudoperíptero)",
      "Presenta gradas corridas en los cuatro lados y ausencia absoluta de podio",
      "Se cubre siempre con cúpula sobre pechinas y carece de frontón triangular",
      "Elimina por completo los órdenes clásicos en favor de pilares lisos"
    ],
    correctIndex: 0,
    explanation: "Heredero de la axialidad etrusca, el templo romano renuncia a la visión periférica griega en favor de una fuerte frontalidad: alto podio, única escalinata delantera, pronaos profundo y cella ensanchada con semicolumnas adosadas."
  },
  {
    id: "rom-13",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué función original cumplía la basílica en la arquitectura civil romana (por ejemplo, la Basílica de Majencio)?",
    options: [
      "Edificio destinado exclusivamente al culto secreto de los dioses orientales",
      "Espacio cubierto polivalente en el foro dedicado a la administración de justicia, transacciones comerciales y reuniones ciudadanas",
      "Recinto subterráneo de enterramiento para los emperadores divinizados",
      "Estadio descubierto para carreras de cuadrigas"
    ],
    correctIndex: 1,
    explanation: "La basílica romana era un gran edificio civil longitudinal (a menudo de tres naves con ábside para el magistrado) cuya capacidad y claridad espacial llevaron a los cristianos del siglo IV a adoptarla como modelo de iglesia."
  },
  {
    id: "rom-14",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué aportan los órdenes toscano y compuesto creados o sistematizados por la arquitectura romana?",
    options: [
      "El toscano simplifica el dórico añadiendo basa y fuste liso, mientras el compuesto fusiona las volutas jónicas con las hojas de acanto corintias",
      "Ambos sustituyen las columnas por pilares góticos baquetonados",
      "El toscano elimina el entablamento y el compuesto prescinde del capitel",
      "Son dos tipos de bóvedas exclusivas de las termas imperiales"
    ],
    correctIndex: 0,
    explanation: "Roma enriqueció los tres órdenes griegos con el orden toscano (de origen etrusco, sobrio, con basa y fuste sin estrías) y el compuesto (máxima suntuosidad ornamental, predilecto en arcos de triunfo)."
  },
  {
    id: "rom-15",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Cómo evolucionó el retrato escultórico romano en el siglo IV d. C. (Bajo Imperio, como el Coloso de Constantino)?",
    options: [
      "Hacia un naturalismo aún más íntimo y psicológico que en época flavia",
      "Hacia el hieratismo monumental, la frontalidad rígida, la geometrización de los rasgos y ojos agrandados e inexpresivos que preludian el arte bizantino",
      "Hacia la recuperación literal del contraposto ligero de Praxíteles",
      "Hacia la desaparición total de la figura humana en la propaganda imperial"
    ],
    correctIndex: 1,
    explanation: "En el Bajo Imperio, la concepción teocrática del emperador aleja el retrato de la anatomía real para convertirlo en un icono hierático, colosal y desmaterializado."
  },
  {
    id: "rom-16",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué sistema permitía evacuar rápidamente a los más de 50 000 espectadores del Coliseo de Roma?",
    options: [
      "Una única escalinata monumental abierta al oeste",
      "Una red radial y anular de galerías abovedadas (ambulacra), escaleras y 80 accesos numerados comunicados con los vomitoria de la cavea",
      "Ascensores hidráulicos situados en el centro de la arena",
      "Pasarelas de madera desmontables apoyadas en el muro exterior"
    ],
    correctIndex: 1,
    explanation: "La ingeniería de circulación del Coliseo (galerías anulares con bóvedas de cañón y arista, vomitoria y segregación social por niveles de grada) sigue siendo un modelo paradigmático de arquitectura funcional de masas."
  },
  {
    id: "rom-17",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué caracteriza al segundo estilo de la pintura mural pompeyana (siglo I a. C.)?",
    options: [
      "La imitación plana de placas de mármol mediante estuco en relieve",
      "El ilusionismo arquitectónico que «rompe» visualmente el muro abriendo columnatas, paisajes y escenas en perspectiva empírica (como en la Villa de los Misterios)",
      "El abandono total del color en favor del dibujo monocromo a tinta",
      "El empleo exclusivo de teselas de vidrio dorado sobre fondo liso"
    ],
    correctIndex: 1,
    explanation: "Frente al primer estilo (incrustación), el segundo estilo pompeyano crea espacios fingidos mediante columnas pintadas, cornisas en escorzo y vistas panorámicas que amplían ilusoriamente las estancias de la domus."
  },
  {
    id: "rom-18",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué elemento hidráulico y estructural definía la calefacción subterránea de las termas romanas (como las de Caracalla)?",
    options: [
      "El hipocausto, cámara subterránea por la que circulaba aire caliente generado en hornos (praefurnia) bajo suelos elevados sobre pilastras de ladrillo",
      "El óculo abierto sobre el frigidarium",
      "El decumano subterráneo relleno de agua termal volcánica",
      "La bóveda de crucería ventilada mediante pináculos"
    ],
    correctIndex: 0,
    explanation: "El hipocausto calentaba tanto el pavimento como las paredes huecas (tubuli) del caldarium y tepidarium, demostrando el extraordinario nivel de la ingeniería civil romana."
  },
  {
    id: "rom-19",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué diferencia funcional existía en la vivienda romana entre la domus y la insula?",
    options: [
      "La domus era la casa unifamiliar patricia organizada en torno al atrio y al peristilo, mientras la insula era un bloque plurifamiliar de pisos en alquiler para clases populares",
      "La domus era un edificio militar fronterizo y la insula un templo rural",
      "Ambas eran palacios imperiales exclusivos de la colina del Palatino",
      "La insula tenía un único piso y la domus carecía de patio interior"
    ],
    correctIndex: 0,
    explanation: "La domus ofrecía amplitud, privacidad y ventilación interior mediante el atrio con impluvium y el peristilo ajardinado; la insula respondía a la alta densidad demográfica urbana con edificios de varias plantas y tiendas (tabernae) en el bajo."
  },
  {
    id: "rom-20",
    periodId: "romano",
    styleLabel: "Arte romano",
    question: "¿Qué recurso narrativo emplea el relieve histórico del Ara Pacis Augustae o de la Columna de Trajano para sugerir profundidad espacial?",
    options: [
      "La aplicación exclusiva de un único plano raso sin superposiciones",
      "La gradación de volúmenes desde el alto relieve en el primer plano hasta el bajorrelieve casi esgrafiado en el fondo (relieve pictórico)",
      "La perspectiva caballera dorada sin volumen escultórico",
      "La sustitución de figuras humanas por inscripciones epigráficas"
    ],
    correctIndex: 1,
    explanation: "El relieve histórico romano domina la ilusión espacial combinando distintos grados de resalte (alto, medio y bajorrelieve o schiacciato antiguo), multiplicando los planos de soldados, arquitecturas y paisajes."
  },

  // ==================== 3. ARTE PALEOCRISTIANO Y BIZANTINO (20 preguntas) ====================
  {
    id: "biz-01",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué solución constructiva permite a Antemio de Tralles e Isidoro de Mileto sustentar la gran cúpula circular de Santa Sofía sobre una planta cuadrada?",
    options: [
      "Cuatro grandes pechinas (triángulos esféricos invertidos) reforzadas longitudinalmente por dos semicúpulas y exedras",
      "Un sistema exterior de arbotantes apuntados y pináculos propios del siglo XIII",
      "Un techo adintelado de madera oculto tras un falso casquete de yeso",
      "Una doble arquería superpuesta de arcos de herradura y medio punto"
    ],
    correctIndex: 0,
    explanation: "La pechina es el gran hallazgo estructural de la Primera Edad de Oro bizantina: resuelve geométricamente el paso de una base cuadrada a un anillo circular trasladando los empujes a cuatro gigantescos pilares y semicúpulas axiales."
  },
  {
    id: "biz-02",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué acontecimiento histórico permitió en el año 313 que el arte paleocristiano abandonara la clandestinidad y desarrollara la arquitectura basilical pública?",
    options: [
      "La coronación imperial de Carlomagno en Roma",
      "El Edicto de Milán promulgado por Constantino, que otorgó libertad de culto al cristianismo",
      "La caída de Constantinopla en poder del Imperio otomano",
      "El Concilio de Trento y la reforma litúrgica contrarreformista"
    ],
    correctIndex: 1,
    explanation: "Con el Edicto de Milán (313) —y posteriormente el Edicto de Tesalónica de Teodosio en 380—, el cristianismo se convierte en religión autorizada y oficial, patrocinando grandes basílicas imperiales como San Pedro del Vaticano o San Juan de Letrán."
  },
  {
    id: "biz-03",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué partes componen la planta canónica de una basílica paleocristiana del siglo IV?",
    options: [
      "Pronaos, naos y opistodomo rodeados de peristilo dórico",
      "Atrio porticado con fuente, nártex para catecúmenos, cuerpo longitudinal de tres o cinco naves con cubierta de madera, transepto y ábside semicircular al este",
      "Sahn descubierto, sala hipóstila de diecinueve naves y muro de la qibla",
      "Planta de cruz griega inscrita con cinco cúpulas sobre tambor y arbotantes"
    ],
    correctIndex: 1,
    explanation: "La basílica paleocristiana adapta la basílica civil romana al eje procesional hacia el altar: atrio, nártex, naves separadas por columnas con claristorio superior, arco triunfal y ábside orientado hacia oriente."
  },
  {
    id: "biz-04",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué efecto estético produce la corona de cuarenta ventanas abiertas en la base de la cúpula de Santa Sofía de Constantinopla?",
    options: [
      "Aumentar la penumbra interior siguiendo el ideal místico románico",
      "Desmaterializar visualmente el arranque de la cúpula de modo que parece «suspendida del cielo por una cadena de oro», según describió Procopio de Cesarea",
      "Reforzar el peso lateral sobre los contrafuertes exteriores",
      "Impedir la entrada de luz directa para proteger los frescos de la humedad"
    ],
    correctIndex: 1,
    explanation: "La densa corona de vanos basales, combinada con mármoles veteados y mosaicos dorados, disuelve la pesadez constructiva y crea un espacio lumínico e ingrávido que simboliza la presencia divina."
  },
  {
    id: "biz-05",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué rasgo ideológico del Imperio bizantino se expresa en los mosaicos de Justiniano y Teodora en el presbiterio de San Vital de Rávena (547)?",
    options: [
      "La separación absoluta entre poder civil y autoridad eclesiástica",
      "El cesaropapismo: la unión de poder político y sagrado en el emperador, representado con nimbo, púrpura imperial y ofrenda eucarística junto al clero y el ejército",
      "La condena iconoclasta de toda representación del emperador en el interior del templo",
      "La sumisión del basileus bizantino a la autoridad del rey visigodo"
    ],
    correctIndex: 1,
    explanation: "En San Vital, Justiniano ocupa el centro compositivo con nimbo solar y patena de oro flanqueado por el arzobispo Maximiano y sus dignatarios, visualizando la teocracia bizantina en la que el emperador es representante de Cristo en la Tierra."
  },
  {
    id: "biz-06",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué rasgos formales caracterizan a los mosaicos bizantinos de San Vital de Rávena?",
    options: [
      "Perspectiva lineal matemática, claroscuro tenebrista y pincelada suelta",
      "Frontalidad, hieratismo, isocefalia, figuras alargadas sin peso corporal (pies en «V»), ricos ropajes planos y fondo dorado atemporal",
      "Desnudo anatómico heroico en contraposto sobre fondos paisajísticos realistas",
      "Composiciones diagonales barrocas con violentos escorzos"
    ],
    correctIndex: 1,
    explanation: "El mosaico parietal bizantino abandona el naturalismo clásico para transmitir una realidad espiritual inmutable: teselas vítreas doradas reflejan la luz, los cuerpos pierden gravedad y la jerarquía sustituye a la profundidad."
  },
  {
    id: "biz-07",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué tipología espacial adopta la iglesia de San Vital de Rávena (526–547)?",
    options: [
      "Planta longitudinal basilical cubierta con armadura de madera a dos aguas",
      "Planta centralizada octogonal cubierta con cúpula ligera de tubos de terracota, rodeada por deambulatorio y galería superior (tribuna)",
      "Planta de cruz latina con doble transepto y girola de capillas radiales",
      "Planta rectangular períptera con pórtico hexástilo"
    ],
    correctIndex: 1,
    explanation: "San Vital desarrolla el espacio centralizado octogonal abovedado de extraordinaria ligereza y dinamismo curvo mediante exedras de dos pisos, modelo directo más tarde para la Capilla Palatina de Aquisgrán."
  },
  {
    id: "biz-08",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué elemento arquitectónico específico corona los capiteles bizantinos tronco-piramidales labrados a trépano en San Vital o Santa Sofía?",
    options: [
      "Un frontón triangular con acróteras",
      "El cimacio, pieza troncopiramidal invertida interpuesta entre el capitel y el arranque del arco para reforzar el apoyo y estilizar el soporte",
      "Un alfiz rectangular con epigrafía cúfica",
      "Un pináculo piramidal con frondas góticas"
    ],
    correctIndex: 1,
    explanation: "El cimacio bizantino descarga los empujes de los arcos sobre el delicado capitel tallado a trépano (efecto de encaje en claroscuro), convirtiéndose en un sello distintivo de la arquitectura justinianea."
  },
  {
    id: "biz-09",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué eran las catacumbas en el arte paleocristiano de los siglos III y IV?",
    options: [
      "Grandes basílicas subterráneas diseñadas para ocultar a toda la población cristiana de Roma",
      "Cementerios colectivos subterráneos excavados en toba volcánica con galerías (ambulacra), nichos (loculi) y cámaras familiares (cubicula) decorados con frescos simbólicos",
      "Palacios fortificados construidos por Constantino en las afueras de Milán",
      "Escuelas de escultura monumental dedicada a estatuas ecuestres"
    ],
    correctIndex: 1,
    explanation: "Las catacumbas no eran refugios cotidianos secretos sino necrópolis legales extramuros (pues los cristianos practicaban la inhumación y no la incineración), donde nació la primera iconografía cristiana simbólica."
  },
  {
    id: "biz-10",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué recurso simbólico caracteriza la pintura paleocristiana de las catacumbas?",
    options: [
      "Representaciones explícitas y sangrientas de la Crucifixión desde el siglo II",
      "Signos crípticos y temas clásicos cristianizados como el pez (ichthys), el crismón, el ancla, el pavo real, el Buen Pastor y escenas veterotestamentarias de salvación (Jonás, Daniel)",
      "Retratos realistas de los emperadores paganos rodeados de filósofos",
      "Escenas mitológicas de batallas navales sin contenido religioso"
    ],
    correctIndex: 1,
    explanation: "El arte paleocristiano temprano adopta motivos helenístico-romanos dotándolos de sentido salvífico cristiano (el moscóforo se convierte en Buen Pastor; el pez funciona como acrónimo griego de Jesucristo) y evita aún el patetismo de la Crucifixión."
  },
  {
    id: "biz-11",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Cuál es la principal manifestación escultórica del arte paleocristiano del siglo IV, ejemplificada por el Sarcófago de Junio Basso (359)?",
    options: [
      "La estatua ecuestre colosal de bronce",
      "El sarcófago de mármol decorado en relieve —de friso continuo o dividido en nichos con columnas— con episodios del Antiguo y Nuevo Testamento",
      "Las portadas monumentales abocinadas con tímpano y arquivoltas",
      "El retablo de madera policromada con escenas de la Pasión"
    ],
    correctIndex: 1,
    explanation: "Ante el recelo hacia la estatuaria exenta (asociada a los ídolos paganos), la escultura paleocristiana se concentra en el relieve funerario de los sarcófagos, como el de Junio Basso con diez escenas en doble registro clasicista."
  },
  {
    id: "biz-12",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué crisis político-religiosa sacudió al arte bizantino entre los siglos VIII y IX (726–843)?",
    options: [
      "La Reforma Protestante de Lutero",
      "La querella iconoclasta, que prohibió y destruyó las imágenes sagradas figurativas hasta su restauración definitiva en 843",
      "La expulsión de los arquitectos griegos hacia al-Ándalus",
      "La prohibición papal del uso de la cúpula en las iglesias orientales"
    ],
    correctIndex: 1,
    explanation: "Durante la crisis iconoclasta, los emperadores prohibieron el culto a los iconos acusándolo de idolatría; tras la victoria iconódula (843), se codificó estrictamente la iconografía bizantina de la Segunda Edad de Oro."
  },
  {
    id: "biz-13",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué tipo de planta arquitectónica se consolidó en la Segunda Edad de Oro bizantina (siglos IX–XII), con ejemplos como San Marcos de Venecia?",
    options: [
      "Planta de cruz griega inscrita en un cuadrado cubierta con cinco cúpulas (una central y cuatro en los brazos o ángulos)",
      "Planta basilical sin bóvedas con techumbre de madera plana",
      "Planta elíptica barroca con fachadas onduladas",
      "Planta hipóstila de diecinueve naves perpendiculares a la qibla"
    ],
    correctIndex: 0,
    explanation: "Frente a la monumentalidad única de Santa Sofía, la Segunda Edad de Oro generalizó la iglesia de cruz griega con cinco cúpulas sobre tambores elevados, difundida por Grecia, los Balcanes, Venecia y Rusia."
  },
  {
    id: "biz-14",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué técnica confiere al mosaico bizantino su brillo iridiscente e inmaterial?",
    options: [
      "El empleo exclusivo de guijarros fluviales sin pulir",
      "El uso de teselas de pasta vítrea coloreada y pan de oro colocadas con leves inclinaciones irregulares para multiplicar los reflejos de la luz",
      "La aplicación de óleo sobre lienzo pegado directamente a la pared",
      "El pulido espejo de placas de granito negro"
    ],
    correctIndex: 1,
    explanation: "A diferencia del mosaico romano de pavimento (piedra mate), el mosaico parietal bizantino utiliza pasta vítrea y láminas de oro encastradas en distintos ángulos sobre el mortero húmedo para hacer vibrar la luz interior."
  },
  {
    id: "biz-15",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué denominación iconográfica recibe la representación bizantina de la Virgen como «Madre de Dios» (a menudo entronizada con el Niño o en la advocación Hodegetria)?",
    options: [
      "Maiestas Domini",
      "Theotokos",
      "Pietà",
      "Inmaculada Concepción barroca"
    ],
    correctIndex: 1,
    explanation: "Definida dogmáticamente en el Concilio de Éfeso (431), la Theotokos preside habitualmente la cuenca absidal de las iglesias bizantinas bajo las variantes Kyriotissa (trono), Hodegetria (la que muestra el camino) o Glykophilousa (ternura)."
  },
  {
    id: "biz-16",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Cómo resolvieron los arquitectos de Santa Sofía la transición entre el plan longitudinal procesional y el espacio centralizado cupulado?",
    options: [
      "Eliminando completamente las naves laterales y dejando un muro circular continuo",
      "Combinando una planta basilical de tres naves con un gran espacio central cuadrado coronado por la cúpula y prolongado en el eje este-oeste por dos enormes semicúpulas",
      "Construyendo dos edificios independientes unidos por un puente exterior",
      "Sustituyendo la cúpula central por un cimborrio gótico octogonal"
    ],
    correctIndex: 1,
    explanation: "Santa Sofía sintetiza de modo genial la basílica longitudinal romana y la rotonda centralizada: el eje procesional hacia el ábside se expande hacia arriba en una cascada escalonada de exedras, semicúpulas y la cúpula mayor."
  },
  {
    id: "biz-17",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué función desempeñaban los edificios paleocristianos de planta centralizada (circular u octogonal) como Santa Constanza en Roma?",
    options: [
      "Servían como baptisterios, mausoleos imperiales y martyria (santuarios conmemorativos sobre la tumba de un mártir)",
      "Eran mercados públicos municipales para la venta de grano",
      "Sustituían al foro romano en las elecciones senatoriales",
      "Eran cuarteles defensivos de la guardia pretoriana"
    ],
    correctIndex: 0,
    explanation: "Mientras la basílica longitudinal acogía la eucaristía comunitaria, la planta centralizada se reservó a funciones simbólicas específicas en torno a un foco central: la pila bautismal (baptisterio) o el sepulcro/reliquia (mausoleo y martyrium)."
  },
  {
    id: "biz-18",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué pieza mueble de eboraria (talla en marfil) ejemplifica el esplendor suntuario de la Rávena bizantina del siglo VI?",
    options: [
      "El Bote de Zamora",
      "La Cátedra del arzobispo Maximiano, recubierta de finas placas de marfil con relieves bíblicos y roleos vegetales",
      "El Tesoro de Guarrazar",
      "La Cruz de los Ángeles de Oviedo"
    ],
    correctIndex: 1,
    explanation: "La Cátedra de Maximiano (c. 545–553) evidencia la convivencia en Bizancio de talleres refinados de origen constantinopolitano y alejandrino especializados en la talla en marfil."
  },
  {
    id: "biz-19",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué significa el término «isocefalia» aplicado a los cortejos musivos de San Vital de Rávena?",
    options: [
      "Que todas las cabezas de los personajes se alinean aproximadamente a la misma altura horizontal, reforzando el ritmo solemne y atemporal",
      "Que las figuras aumentan de tamaño cuanto más lejos se encuentran del espectador",
      "Que los cuerpos se esculpen con el canon clásico de siete cabezas",
      "Que solo se representan bustos sin cuerpo inferior"
    ],
    correctIndex: 0,
    explanation: "La isocefalia, junto a la frontalidad y la ausencia de profundidad paisajística, confiere a los séquitos de Justiniano y Teodora una cadencia procesional hierática y ceremonial."
  },
  {
    id: "biz-20",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte paleocristiano y bizantino",
    question: "¿Qué función cumple el iconostasio en la iglesia bizantina posiconoclasta?",
    options: [
      "Es una torre campanario exenta situada junto al atrio",
      "Es una pantalla o cancel monumental cubierto de iconos que separa el presbiterio (santuario) del espacio de los fieles",
      "Es el nombre que recibe la galería superior reservada a las mujeres",
      "Es la pila de abluciones colocada en el centro del patio exterior"
    ],
    correctIndex: 1,
    explanation: "El iconostasio materializa la frontera simbólica entre lo celeste y lo terrenal en la liturgia ortodoxa, organizando los iconos (Cristo, Theotokos, santos y fiestas litúrgicas) según un orden teológico estricto."
  },

  // ==================== 4. ARTE PRERROMÁNICO (20 preguntas) ====================
  {
    id: "pre-01",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Por qué se considera Santa María del Naranco (842–848) un precedente técnico directo de la arquitectura románica?",
    options: [
      "Porque aboveda íntegramente sus dos pisos con bóveda de cañón reforzada mediante arcos fajones contrarrestados al exterior por contrafuertes",
      "Porque emplea bóvedas de crucería estrelladas y grandes rosetones acristalados",
      "Porque adopta una planta hipóstila islámica orientada hacia el muro de la qibla",
      "Porque introduce el hormigón armado en voladizo sobre un salto de agua"
    ],
    correctIndex: 0,
    explanation: "El aula regia de Ramiro I en el monte Naranco articula dos siglos antes del Románico Pleno la lógica tectónica de bóveda de cañón pétrea con arcos fajones y estribos o contrafuertes exteriores estriados."
  },
  {
    id: "pre-02",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Cuál fue la función original para la que el rey Ramiro I mandó construir Santa María del Naranco cerca de Oviedo?",
    options: [
      "Una mezquita de barrio reconvertida tras la conquista de Asturias",
      "Un pabellón civil áulico o aula regia de recreo y representación real (transformado más tarde en iglesia)",
      "Un monasterio benedictino cluniacense con gran claustro porticado",
      "Un mausoleo subterráneo exclusivo para los obispos visigodos de Toledo"
    ],
    correctIndex: 1,
    explanation: "Santa María del Naranco formaba parte de un complejo palatino real (junto a la iglesia de San Miguel de Lillo), con una cripta o baño inferior y una gran sala noble superior abierta en ambos extremos por miradores de triple arquería peraltada."
  },
  {
    id: "pre-03",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué tipo de arco caracteriza especialmente al arte asturiano del periodo ramirense (Santa María del Naranco)?",
    options: [
      "El arco peraltado de medio punto (cuya flecha supera la semiluz prolongando verticalmente el arranque)",
      "El arco conopial flamígero del siglo XV",
      "El arco de herradura apuntado o túmido nazarí",
      "El arco carpanel rebajado del Renacimiento"
    ],
    correctIndex: 0,
    explanation: "El arco peraltado estiliza verticalmente las arquerías de los miradores y muros interiores del Naranco, acompañado de columnas sogueadas, capiteles troncopiramidales y medallones en las enjutas."
  },
  {
    id: "pre-04",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Cómo se diferencia el arco de herradura visigodo del arco de herradura califal islámico?",
    options: [
      "El visigodo se prolonga un tercio (1/3) del radio bajo la línea de imposta, carece de alfiz y su trasdós suele caer vertical; el califal es más cerrado (1/2 del radio) y se enmarca en alfiz",
      "El visigodo es siempre apuntado y el califal nunca supera los 180 grados",
      "El visigodo se construye únicamente en ladrillo y el califal únicamente en granito a hueso",
      "No existe ninguna diferencia geométrica ni decorativa entre ambos"
    ],
    correctIndex: 0,
    explanation: "En templos visigodos como San Juan de Baños o San Pedro de la Nave el arco de herradura es más abierto (1/3 del radio) y carece de alfiz, mientras en al-Ándalus (y luego en el mozárabe) se cierra hasta la mitad del radio y se enmarca en alfiz."
  },
  {
    id: "pre-05",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué técnica de talla escultórica caracteriza los capiteles historiados visigodos de San Pedro de la Nave (Zamora)?",
    options: [
      "El bulto redondo naturalista pulido a trépano",
      "El relieve plano a dos planos tallado a bisel, de marcado esquematismo geométrico (Daniel en el foso de los leones y Sacrificio de Isaac)",
      "La fundición en bronce dorado mediante cera perdida",
      "El escorzo pictórico en altorrelieve con perspectiva aérea"
    ],
    correctIndex: 1,
    explanation: "La escultura visigoda del siglo VII renuncia al modelado tridimensional clásico y trabaja la piedra en dos planos nítidos con aristas a bisel, logrando composiciones claras, simétricas y expresivas."
  },
  {
    id: "pre-06",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué célebre conjunto de orfebrería visigoda (siglo VII) reúne coronas votivas de oro con pedrería en cabujón como la de Recesvinto?",
    options: [
      "El Tesoro de Villena",
      "El Tesoro de Guarrazar (hallado cerca de Toledo)",
      "La Cámara Santa de la Catedral de Oviedo",
      "El Tesoro de San Isidoro de León"
    ],
    correctIndex: 1,
    explanation: "El Tesoro de Guarrazar muestra la maestría de los talleres áulicos toledanos en oro, zafiros, perlas y técnica del cloisonné, concebidas para colgar sobre el altar como ofrenda real."
  },
  {
    id: "pre-07",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué monumento carolingio (finales siglo VIII – inicios IX) se inspira directamente en la planta octogonal de San Vital de Rávena para legitimar la renovatio imperii de Carlomagno?",
    options: [
      "La Abadía de Saint-Denis",
      "La Capilla Palatina de Aquisgrán (obra de Odón de Metz)",
      "La Catedral de Espira",
      "La iglesia de San Miguel de Hildesheim"
    ],
    correctIndex: 1,
    explanation: "Carlomagno tomó Rávena y Roma como referentes imperiales: la Capilla Palatina de Aquisgrán adopta un núcleo octogonal abovedado rodeado de deambulatorio de dieciséis lados y tribuna donde se situaba el trono imperial."
  },
  {
    id: "pre-08",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué singular aportación arquitectónica europea introduce el arte carolingio en la fachada occidental de las iglesias monásticas (como Corvey)?",
    options: [
      "El Westwerk o cuerpo occidental monumental flanqueado por torres, concebido como tribuna imperial y fortaleza simbólica",
      "El alminar de planta cuadrada decorado con paños de sebka",
      "La fachada retablo barroca de perfil mixtilíneo",
      "El peristilo octástilo sobre estilóbato curvado"
    ],
    correctIndex: 0,
    explanation: "El Westwerk carolingio crea la imagen monumental de fachada con torres gemelas que posteriormente evolucionaría hacia las fachadas armónicas del Románico y del Gótico."
  },
  {
    id: "pre-09",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Quiénes crearon el arte mozárabe o de repoblación del siglo X en el norte de la península ibérica?",
    options: [
      "Maestros franceses procedentes de la abadía de Cluny",
      "Cristianos procedentes de al-Ándalus (mozárabes) que emigraron a los reinos cristianos del norte llevando consigo formas constructivas islámicas como el arco de herradura califal y el alfiz",
      "Comerciantes venecianos establecidos en el Camino de Santiago",
      "Alarifes nazaríes del siglo XV tras la toma de Granada"
    ],
    correctIndex: 1,
    explanation: "El arte mozárabe o de repoblación (San Miguel de Escalada, Santiago de Peñalba, San Baudelio de Berlanga) fusiona la tradición litúrgica hispanovisigoda con recursos andalusíes (arco de herradura con alfiz, bóvedas gallonadas y modillones de rollos)."
  },
  {
    id: "pre-10",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué extraordinaria manifestación pictórica del siglo X ilustra los Comentarios al Apocalipsis de Beato de Liébana?",
    options: [
      "Los frescos pompeyanos del cuarto estilo",
      "Los códices iluminados conocidos como Beatos mozárabes (como el Beato de Tábara o el de Girona, con la iluminadora Ende), caracterizados por bandas cromáticas planas e intenso expresionismo visionario",
      "Los retablos al óleo de los primitivos flamencos",
      "Las vidrieras radiantes de la Sainte-Chapelle"
    ],
    correctIndex: 1,
    explanation: "Los Beatos destacan por su absoluta libertad cromática (amarillos, rojos, verdes y azules saturados en franjas horizontales), ausencia de profundidad y fuerza simbólica que fascinó incluso a artistas contemporáneos como Picasso."
  },
  {
    id: "pre-11",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué elementos decorativos caracterizan los paramentos de Santa María del Naranco?",
    options: [
      "Vidrieras polícromas con tracería flamígera",
      "Columnas sogueadas (talladas imitando cuerdas), medallones circulares con animales y jinetes, y franjas verticales estriadas con relieves estilizados",
      "Mosaicos dorados bizantinos de cortejo imperial",
      "Yeserías de ataurique con inscripciones en escritura nasjí"
    ],
    correctIndex: 1,
    explanation: "El estilo ramirense combina la robustez estructural con una ornamentación refinada de sogueados, clípeos o medallones en las enjutas de los arcos y celosías caladas en los vanos."
  },
  {
    id: "pre-12",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué iglesia asturiana de la época de Alfonso II el Casto (inicios del siglo IX) conserva el conjunto más importante de pintura mural prerrománica de Europa?",
    options: [
      "San Clemente de Tahüll",
      "San Julián de los Prados (Santullano, Oviedo), con frescos anicónicos de arquitecturas fingidas y cruces de tradición tardorromana",
      "San Juan de Baños",
      "San Miguel de Escalada"
    ],
    correctIndex: 1,
    explanation: "Los frescos de Santullano decoran los muros con arquitecturas ilusionistas en perspectiva, cortinajes y cruces gemadas sin figuras humanas, conectando el reino asturiano con la memoria artística de Roma."
  },
  {
    id: "pre-13",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué elemento estructural singular sostiene la cubierta de la ermita mozárabe de San Baudelio de Berlanga (Soria)?",
    options: [
      "Una gigantesca columna central de la que parten ocho nervios en forma de palmera para sustentar la bóveda",
      "Cuatro pilares cruciformes con arbotantes exteriores",
      "Una cúpula semiesférica de hormigón con óculo abierto",
      "Un bosque de cien columnas con doble arquería bícroma"
    ],
    correctIndex: 0,
    explanation: "La célebre «palmera» central de San Baudelio de Berlanga (siglo XI) constituye una de las soluciones espaciales más originales de la arquitectura altomedieval hispánica."
  },
  {
    id: "pre-14",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Cómo se construían habitualmente los muros de las iglesias visigodas del siglo VII (como San Juan de Baños o Quintanilla de las Viñas)?",
    options: [
      "Con ladrillo fino revestido de azulejería nazarí",
      "Con grandes sillares de piedra bien escuadrados colocados a hueso (sin argamasa) en hiladas regulares",
      "Con hormigón romano revestido de mármol veteado",
      "Con tapial de tierra apisonada sin cimientos"
    ],
    correctIndex: 1,
    explanation: "La arquitectura visigoda destaca por la excelente calidad de su sillería de tradición romana, articulando volúmenes geométricos compactos, ventanas estrechas y cabeceras compartimentadas."
  },
  {
    id: "pre-15",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué elemento característico remata los aleros de tejado en las iglesias mozárabes (como Santiago de Peñalba o San Miguel de Escalada)?",
    options: [
      "Pináculos góticos con gárgolas",
      "Modillones de rollos o lóbulos escalonados, de directa inspiración califal cordobesa",
      "Frontones triangulares con triglifos",
      "Bandas lombardas con arquillos ciegos"
    ],
    correctIndex: 1,
    explanation: "Los modillones de rollos que sostienen los aleros, junto a la cúpula gallonada y el arco de herradura enmarcado en alfiz, prueban la permeabilidad técnica entre al-Ándalus y los reinos cristianos del siglo X."
  },
  {
    id: "pre-16",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué rasgo distingue el programa de la cámara suprayacente (tribuna o mirador) en los dos extremos cortos de Santa María del Naranco?",
    options: [
      "Muros completamente cerrados sin ningún vano",
      "Dos miradores abiertos al paisaje mediante triples arquerías peraltadas sobre columnas sogueadas que inundan de luz la sala noble",
      "Dos grandes rosetones góticos con vidrieras de colores",
      "Dos ábsides semicirculares con mosaicos dorados"
    ],
    correctIndex: 1,
    explanation: "Los belvederes o miradores abiertos al valle de Oviedo confirman el carácter áulico y representativo del edificio de Ramiro I, muy alejado de la oscuridad de una iglesia rural tradicional."
  },
  {
    id: "pre-17",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué pieza destacada de la orfebrería asturiana (siglo IX–X) se convirtió en emblema del Reino de Asturias?",
    options: [
      "La Cruz de los Ángeles y la Cruz de la Victoria, recubiertas de oro, filigrana, camafeos y esmaltes",
      "La Custodia de Arfe de la Catedral de Toledo",
      "El Cáliz de Doña Urraca en estilo románico pleno",
      "La Corona de hierro de los reyes lombardos"
    ],
    correctIndex: 0,
    explanation: "Custodiadas en la Cámara Santa de Oviedo, la Cruz de los Ángeles (808, Alfonso II) y la Cruz de la Victoria (908, Alfonso III) son obras maestras de la orfebrería prerrománica europea."
  },
  {
    id: "pre-18",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué rasgo singulariza el arte otoniano del siglo X en Alemania (como San Miguel de Hildesheim) como puente hacia el Románico?",
    options: [
      "La adopción del arco de herradura califal",
      "La gran escala monumental de sus iglesias de doble cabecera y alternancia de pilares y columnas (ritmo alterno), junto a célebres puertas de bronce historiadas",
      "La sustitución de la piedra por estructuras de hierro",
      "La desaparición completa de la arquitectura abovedada"
    ],
    correctIndex: 1,
    explanation: "El arte otoniano hereda el prestigio imperial carolingio y formula soluciones (doble ábside, ritmo alterno de soportes, gran escultura en bronce del obispo Bernward) que fructifican directamente en el Románico germánico."
  },
  {
    id: "pre-19",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué función tenía el iconostasio o cancel pétreo en las iglesias visigodas y asturianas prerrománicas?",
    options: [
      "Separar físicamente el presbiterio —reservado al clero— del espacio destinado a los fieles, conforme a la liturgia hispánica antigua",
      "Sostener el peso de la cúpula central",
      "Impedir la entrada del agua de lluvia por el pórtico",
      "Exhibir trofeos militares capturados en campaña"
    ],
    correctIndex: 0,
    explanation: "La liturgia hispana o mozárabe exigía una marcada compartimentación espacial (cabecera tripartita, canceles y cortinas) que distinguía claramente los recintos sagrados del presbiterio y las sacristías laterales."
  },
  {
    id: "pre-20",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Qué elemento constructivo de Santa María del Naranco demuestra la voluntad de dinamizar el muro y evitar la monotonía de la mampostería?",
    options: [
      "Las arquerías ciegas adosadas a los muros interiores en correspondencia exacta con los arcos fajones y los contrafuertes exteriores",
      "El revestimiento completo de azulejos policromados vidriados",
      "La apertura de grandes ventanales ojivales desde el suelo hasta la bóveda",
      "La sustitución de los muros laterales por columnas dóricas exentas"
    ],
    correctIndex: 0,
    explanation: "El Naranco consigue una articulación arquitectónica coherente en la que cada arco fajón interior se corresponde con una pilastra/columna adosada y con un contrafuerte estriado al exterior, anticipando el sistema constructivo románico."
  },

  // ==================== 5. ARTE ISLÁMICO Y MUDÉJAR (20 preguntas) ====================
  {
    id: "isl-01",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué solución estructural idearon los maestros de la Mezquita de Córdoba para ganar altura y luminosidad en la sala de oración (haram)?",
    options: [
      "Un sistema de doble arquería superpuesta con arcos de herradura inferiores de entibo y arcos de medio punto superiores sobre pilares, con bicromía de piedra y ladrillo",
      "Grandes bóvedas de arista romanas apoyadas sobre muros continuos sin columnas",
      "Pilares fasciculados góticos y vidrieras corridas en el claristorio",
      "Una única cúpula semiesférica de 43 metros con óculo central"
    ],
    correctIndex: 0,
    explanation: "Al reutilizar fustes romanos y visigodos de escasa altura, los constructores de Abd al-Rahman I idearon una doble arquería (inspirada en el Acueducto de los Milagros de Mérida) que elevaba el techo sin cerrar la circulación visual ni la luz."
  },
  {
    id: "isl-02",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué revela el fragmento pictórico de La flautista de Santa Clara la Real (Murcia, siglo XII) sobre el uso de imágenes en al-Ándalus?",
    options: [
      "Que en los recintos civiles y palacios islámicos existió pintura figurativa cortesana frente a la prohibición de imágenes en los edificios religiosos",
      "Que la pintura religiosa de las mezquitas andalusíes empleaba habitualmente escenas musicales figuradas",
      "Que la perspectiva lineal matemática del Quattrocento ya se aplicaba en Murcia en el siglo XII",
      "Que los almorávides impusieron el óleo sobre lienzo como técnica oficial en al-Ándalus"
    ],
    correctIndex: 0,
    explanation: "Procedente del palacio del emir murciano Ibn Mardanis (el Rey Lobo), esta pintura al temple sobre estuco prueba que el aniconismo estricto regía en mezquitas, mientras la corte palatina disfrutaba de pintura figurativa de tradición fatimí y oriental."
  },
  {
    id: "isl-03",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Cuáles son los tres motivos ornamentales permitidos que dominan el revestimiento anicónico (horror vacui) de la arquitectura religiosa islámica?",
    options: [
      "Escenas evangélicas, retratos de califas y bestiarios antropomorfos",
      "La epigrafía caligráfica (cúfica y nasjí), el ataurique vegetal estilizado y la lacería geométrica",
      "Los órdenes dórico, jónico y corintio con metopas historiadas",
      "Los frescos de perspectiva arquitectónica pompeyana"
    ],
    correctIndex: 1,
    explanation: "El aniconismo sagrado canalizó la creatividad islámica hacia la caligrafía coránica, la decoración vegetal estilizada (ataurique) y las complejas tramas geométricas infinitas (lacería), que simbolizan el orden divino."
  },
  {
    id: "isl-04",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué función litúrgica cumplen el muro de la qibla y el nicho del mihrab en una mezquita?",
    options: [
      "Guardar el tesoro de la ciudad y servir de tribuna para los músicos",
      "Indicar la orientación sagrada hacia La Meca (qibla) y focalizar la oración comunitaria mediante un nicho ricamente decorado (mihrab) vacío de imágenes",
      "Alojar la pila de abluciones antes de entrar al patio",
      "Sostener el alminar desde donde el almuédano llama a la oración"
    ],
    correctIndex: 1,
    explanation: "El muro de la qibla orienta al creyente hacia La Meca (aunque en Córdoba mira excepcionalmente hacia el sur/sureste) y el mihrab marca el punto sagrado más destacado, precedido a veces de la macsura reservada al califa."
  },
  {
    id: "isl-05",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué innovaciones constructivas y decorativas convierten la ampliación de Al-Hakam II (961–966) en la cima artística de la Mezquita de Córdoba?",
    options: [
      "La introducción de arcos polilobulados entrecruzados, bóvedas califales de nervios que no se cruzan en el centro y mosaicos de teselas doradas enviados por el emperador bizantino en el mihrab",
      "La sustitución de las columnas por pilares góticos con vidrieras",
      "El derribo completo del patio de los Naranjos",
      "La construcción de una cúpula de hormigón armado con óculo abierto"
    ],
    correctIndex: 0,
    explanation: "Al-Hakam II dotó a la macsura y al mihrab de una suntuosidad incomparable: bóvedas de arcos entrecruzados que dejan libre un polígono central (evitando la concentración de cargas) y mosaicos ejecutados con teselas y maestros de Bizancio."
  },
  {
    id: "isl-06",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Por qué se amplió lateralmente hacia el este la Mezquita de Córdoba bajo Almanzor (987) en lugar de continuar hacia el sur?",
    options: [
      "Por la proximidad del río Guadalquivir al sur, lo que descentró el mihrab respecto al eje geométrico total del edificio",
      "Porque el Corán prohibía cualquier ampliación hacia el sur",
      "Porque en el costado sur ya existía la catedral renacentista",
      "Para transformar la planta hipóstila en planta de cruz latina"
    ],
    correctIndex: 0,
    explanation: "Al encontrarse el río Guadalquivir al sur de la qibla de Al-Hakam II, Almanzor añadió ocho naves longitudinales hacia el este, duplicando casi la superficie hasta alcanzar diecinueve naves y dejando el mihrab desplazado del eje central."
  },
  {
    id: "isl-07",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué simbolismo y composición arquitectónica definen el Patio de los Leones de la Alhambra de Granada (siglo XIV, Muhammad V)?",
    options: [
      "Una fortaleza militar austera sin agua ni vegetación",
      "Un jardín crucero que evoca el Paraíso coránico con cuatro canales de agua convergentes en la Fuente de los doce leones, rodeado de pórticos con 124 finísimas columnas de mármol y arcos peraltados de mocárabes",
      "Un anfiteatro elíptico destinado a justas caballerescas",
      "Un claustro románico de pilares cruciformes y bóvedas de arista"
    ],
    correctIndex: 1,
    explanation: "El Patio de los Leones es la obra maestra de la arquitectura palatina nazarí: integra arquitectura ingrávida (columnas agrupadas con capitel nazarí y paños de sebka calados), agua, luz y poesía epigráfica en torno a los cuatro ríos del Paraíso."
  },
  {
    id: "isl-08",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué son los mocárabes tan característicos de las salas de Dos Hermanas y Abencerrajes en la Alhambra de Granada?",
    options: [
      "Sillares de granito almohadillado colocados en los zócalos exteriores",
      "Prismas colgantes de yeso o madera yuxtapuestos en forma de estalactitas que descomponen la luz en cúpulas, arcos y capiteles",
      "Azulejos hexagonales reservados exclusivamente a los suelos",
      "Torres defensivas albarranas unidas a la muralla por un arco"
    ],
    correctIndex: 1,
    explanation: "Las bóvedas de mocárabes nazaríes crean una constelación geométrica tridimensional que multiplica los reflejos lumínicos (como la cúpula estrellada de la Sala de Dos Hermanas), ocultando la estructura real tras una ilusión celeste."
  },
  {
    id: "isl-09",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Cómo se construye el capitel nazarí característico del Patio de los Leones en la Alhambra?",
    options: [
      "Con dos volutas jónicas lisas y un equino dórico",
      "Con un cuerpo inferior cilíndrico adornado con cintas o collarinos y un cuerpo superior cúbico recubierto de ataurique o mocárabes",
      "Con un único tambor de granito sin ninguna moldura",
      "Con escenas historiadas de santos talladas en altorrelieve"
    ],
    correctIndex: 1,
    explanation: "El capitel nazarí combina la transición geométrica de cilindro inferior a prisma superior, soportando arcos peraltados y angrelados que acentúan la ligereza aérea de los pórticos granadinos."
  },
  {
    id: "isl-10",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué caracteriza a la arquitectura almohade en al-Ándalus (siglos XII–XIII), ejemplificada por la Giralda y la Torre del Oro de Sevilla?",
    options: [
      "El barroquismo sobrecargado de yeserías policromadas en exteriores",
      "La sobriedad estructural, el empleo magistral del ladrillo, los arcos de herradura apuntados (túmidos) y los grandes paños geométricos de sebka (red de rombos)",
      "El uso exclusivo de mármol blanco griego y frontones triangulares",
      "La construcción de iglesias de peregrinación con girola"
    ],
    correctIndex: 1,
    explanation: "El rigorismo religioso almohade redujo los excesos decorativos taifas en favor de proporciones claras, ladrillo visto, paños de sebka y monumentalidad defensiva y religiosa."
  },
  {
    id: "isl-11",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué es el arte mudéjar, fenómeno genuinamente hispánico desarrollado entre los siglos XII y XVI?",
    options: [
      "El arte realizado en Marruecos por artesanos franceses",
      "El arte construido en los reinos cristianos peninsulares por alarifes musulmanes (o bajo su tradición técnica), combinando tipologías cristianas con materiales y ornamentos islámicos (ladrillo, yeso, madera y cerámica)",
      "El arte visigodo anterior a la llegada del islam en el 711",
      "La arquitectura barroca murciana del siglo XVIII"
    ],
    correctIndex: 1,
    explanation: "El mudéjar representa una extraordinaria síntesis intercultural hispánica (torres de Teruel, sinagogas e iglesias de Toledo, Real Alcázar de Sevilla), destacando por sus ladrillos en esquinilla, yeserías y armaduras de par y nudillo."
  },
  {
    id: "isl-12",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué papel cumple el agua en los palacios andalusíes como la Alhambra y el Generalife?",
    options: [
      "Tiene una función estrictamente defensiva en fosos exteriores",
      "Actúa como elemento arquitectónico, sensorial y simbólico: espejos de agua duplican los pórticos, refrescan el ambiente y evocan la fluidez y el Paraíso coránico",
      "Se oculta completamente bajo tierra para evitar la humedad en los yesos",
      "Solo se utiliza en baños públicos situados fuera de la medina"
    ],
    correctIndex: 1,
    explanation: "Tanto la alberca quieta del Patio de los Arrayanes (que duplica la Torre de Comares) como los surtidores y canales del Patio de los Leones integran el agua como material arquitectónico vivo."
  },
  {
    id: "isl-13",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Por qué la arquitectura islámica emplea frecuentemente materiales modestos como el ladrillo, el tapial, el yeso y la madera?",
    options: [
      "Porque desconocían el trabajo de la piedra caliza",
      "Por rapidez constructiva, economía y sentido teológico de la fugacidad de las obras humanas frente a la eternidad de Alá, revistiendo luego los interiores con yeserías, alicatados y luz",
      "Porque en al-Ándalus no existían canteras de piedra ni mármol",
      "Por imposición de los gremios góticos europeos"
    ],
    correctIndex: 1,
    explanation: "El contraste entre exteriores sobrios de tapial o ladrillo e interiores resplandecientes de yeso, cerámica vidriada y madera tallada constituye una constante estética de la arquitectura andalusí."
  },
  {
    id: "isl-14",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué función tiene el alfiz en la arquitectura hispanomusulmana?",
    options: [
      "Es la moldura rectangular que enmarca exteriormente un arco (generalmente de herradura o polilobulado), delimitando las enjutas o albanegas decoradas",
      "Es la torre desde la que se convoca a la oración",
      "Es el púlpito escalonado desde el que predica el imán",
      "Es el patio abierto con naranjos situado al norte de la mezquita"
    ],
    correctIndex: 0,
    explanation: "El alfiz dota de orden geométrico ortogonal al vano curvo y crea espacios triangulares (albanegas) idóneos para el despliegue de ataurique y epigrafía."
  },
  {
    id: "isl-15",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué función tenían el sahn y el alminar en el conjunto espacial de una mezquita aljama?",
    options: [
      "El sahn es el patio porticado descubierto con la fuente de abluciones (sabil) y el alminar es la torre desde la cual el almuédano llama a la oración",
      "El sahn es la cámara del tesoro y el alminar la tribuna del califa",
      "El sahn es el muro de orientación a La Meca y el alminar la sala de columnas",
      "Ambos son recintos cerrados destinados a los tribunales civiles"
    ],
    correctIndex: 0,
    explanation: "Antes de acceder al haram o sala hipóstila de oración, los fieles realizan las abluciones rituales en el sahn, presidido visualmente por el alminar (como el de Abd al-Rahman III en Córdoba o la Giralda en Sevilla)."
  },
  {
    id: "isl-16",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué palacio de época de los reinos de taifas (siglo XI) sobresale por sus arcos mixtilíneos entrecruzados y su exuberante decoración en yeso?",
    options: [
      "La Aljafería de Zaragoza",
      "El Palacio de Versalles",
      "Medina Azahara",
      "El Escorial"
    ],
    correctIndex: 0,
    explanation: "La Aljafería de Zaragoza expresa la búsqueda de legitimación suntuaria de los reyes de taifas mediante una espectacular fantasía de arcos polilobulados, mixtilíneos y yeserías caladas."
  },
  {
    id: "isl-17",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué ciudad palatina mandó edificar Abd al-Rahman III a las afueras de Córdoba en el siglo X como símbolo propagandístico del nuevo Califato?",
    options: [
      "La Alhambra",
      "Medina Azahara (Madinat al-Zahra), dispuesta en tres terrazas escalonadas con el Salón Rico como gran espacio protocolario",
      "El Castillejo de Monteagudo",
      "La Alcazaba de Málaga"
    ],
    correctIndex: 1,
    explanation: "Medina Azahara (iniciada en 936) combinó urbanismo escalonado, mármoles, ataurique refinado y arquerías califales bícromas para deslumbrar a las embajadas extranjeras."
  },
  {
    id: "isl-18",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué distingue al arte mardanisí del siglo XII en Murcia (palacio de Santa Clara la Real y Castillejo de Monteagudo)?",
    options: [
      "La introducción del primer estilo gótico francés en el sureste",
      "Un brillante foco palatino andalusí con jardines de crucero, patios con albercas, yeserías de ataurique y la pintura figurativa cortesana de La flautista",
      "La construcción exclusivamente de anfiteatros romanos reutilizados",
      "La ausencia total de decoración vegetal o epigráfica"
    ],
    correctIndex: 1,
    explanation: "Bajo Ibn Mardanis (1147–1172), Murcia fue capital de un poderoso reino andalusí cuyos palacios anticiparon fórmulas espaciales (jardín crucero, pórticos tripartitos) que culminarían más tarde en la Alhambra."
  },
  {
    id: "isl-19",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Qué diferencia estilística existe entre la escritura cúfica y la escritura nasjí en la epigrafía islámica?",
    options: [
      "La cúfica es angulosa, geométrica y monumental (muy usada en el periodo califal), mientras la nasjí es cursiva, fluida y estilizada (predominante en el periodo nazarí)",
      "La cúfica se emplea únicamente en monedas y la nasjí solo en manuscritos cristianos",
      "Ambas utilizan alfabeto latino adaptado al árabe",
      "La nasjí carece de cualquier valor decorativo en los palacios"
    ],
    correctIndex: 0,
    explanation: "Ambos estilos caligráficos conviven en la Alhambra y otros conjuntos andalusíes, combinando versículos coránicos con lemas dinásticos como el nazarí «Solo Dios es vencedor»."
  },
  {
    id: "isl-20",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico y mudéjar",
    question: "¿Cómo se denominan los zócalos de pequeñas piezas de cerámica vidriada cortadas geométricamente que protegen e iluminan la parte baja de los muros de la Alhambra?",
    options: [
      "Fresco a buon fresco",
      "Alicatados",
      "Tímpanos historiados",
      "Metopas policromadas"
    ],
    correctIndex: 1,
    explanation: "Los alicatados combinan función práctica (proteger de la humedad y el roce la parte inferior del muro) con refinada lacería geométrica en tonos verdes, azules, melados, negros y blancos."
  },

  // ==================== 6. ARTE ROMÁNICO (20 preguntas) ====================
  {
    id: "rma-01",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué factor histórico-cultural explica la unidad internacional del arte románico en la Europa occidental de los siglos XI y XII?",
    options: [
      "La expansión de la Orden Benedictina desde la abadía de Cluny, las rutas de peregrinación (Camino de Santiago) y la circulación de cuadrillas itinerantes de canteros",
      "El decreto imperial del emperador bizantino Justiniano",
      "La invención de la imprenta y la difusión de grabados italianos",
      "La centralización artística dirigida por la Academia de París"
    ],
    correctIndex: 0,
    explanation: "El Románico es el primer estilo internacional europeo de la Edad Media gracias a la Reforma Gregoriana, la red de monasterios cluniacenses y el intenso intercambio cultural y técnico del Camino de Santiago."
  },
  {
    id: "rma-02",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué función estructural y litúrgica cumple la girola o deambulatorio en una iglesia románica de peregrinación (como Santiago de Compostela)?",
    options: [
      "Alojar el coro de los monjes lejos de las reliquias",
      "Permitir que los peregrinos rodeen el altar mayor y veneren las reliquias en las capillas radiales (absidiolos) sin interrumpir la celebración litúrgica",
      "Sostener los arbotantes exteriores de las naves laterales",
      "Servir de claustro descubierto para la lectura diaria"
    ],
    correctIndex: 1,
    explanation: "La iglesia de peregrinación adapta la planta de cruz latina a la afluencia masiva de devotos prolongando las naves laterales alrededor del presbiterio (girola) y abriendo capillas radiales."
  },
  {
    id: "rma-03",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Por qué la arquitectura románica exige muros extraordinariamente gruesos con vanos pequeños (saeteras) y contrafuertes exteriores adosados?",
    options: [
      "Por incapacidad para fabricar vidrio transparente en el siglo XI",
      "Porque el peso y los empujes laterales continuos de las bóvedas de cañón de piedra descargan directamente sobre todo el muro, impidiendo abrir grandes huecos",
      "Por prohibición explícita de la regla de San Benito contra la luz solar",
      "Porque se construían con adobe sin mortero"
    ],
    correctIndex: 1,
    explanation: "Al sustituir las techumbres combustibles de madera por bóvedas integrales de piedra (cañón con arcos fajones), el muro se convierte en elemento portante continuo reforzado por pilares compuestos y contrafuertes exteriores, generando la característica penumbra románica."
  },
  {
    id: "rma-04",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué doble función desempeña la tribuna situada sobre las naves laterales en las iglesias románicas de peregrinación?",
    options: [
      "Iluminar el altar con vidrieras góticas y sostener la aguja central",
      "Contrarrestar los empujes laterales de la bóveda de cañón de la nave central (a modo de bóveda de cuarto de cañón) y ampliar el aforo para acoger a los peregrinos",
      "Servir exclusivamente como biblioteca y scriptorium monástico",
      "Recoger el agua de lluvia mediante gárgolas exteriores"
    ],
    correctIndex: 1,
    explanation: "La tribuna combina función tectónica (absorbe el empuje transversal de la nave mayor) y función práctica (aumenta la capacidad del templo para las multitudes del Camino de Santiago)."
  },
  {
    id: "rma-05",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué es el pilar cruciforme o compuesto característico del Románico Pleno?",
    options: [
      "Una columna monolítica lisa de orden toscano",
      "Un pilar de sección en cruz con semicolumnas adosadas en sus frentes, diseñadas para recoger con coherencia los arcos fajones y los arcos formeros",
      "Un haz de finísimos baquetones destinado únicamente a bóvedas estrelladas",
      "Un soporte metálico revestido de yeso"
    ],
    correctIndex: 1,
    explanation: "El pilar compuesto responde racionalmente a la articulación del espacio románico: cada semicolumna adosada continúa visualmente hacia arriba en un arco fajón o en un arco formero."
  },
  {
    id: "rma-06",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿En torno a qué espacio neurálgico se organizan todas las dependencias de un monasterio benedictino románico?",
    options: [
      "En torno a un foro comercial abierto a la ciudad",
      "En torno al claustro porticado cuadrado, alrededor del cual se distribuyen la iglesia abacial (norte), la sala capitular (este), el refectorio y cocina (sur) y las dependencias de servicio (oeste)",
      "En torno a una plaza elíptica barroca con columnata",
      "En torno a un anfiteatro semicircular"
    ],
    correctIndex: 1,
    explanation: "El claustro ordena la vida comunitaria bajo la regla ora et labora, conectando el espacio litúrgico (iglesia) con el gobierno (sala capitular), la vida cotidiana (refectorio y dormitorio) y la cultura (scriptorium)."
  },
  {
    id: "rma-07",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué rasgo constructivo diferencia al Primer Románico o románico lombardo catalán (como San Clemente de Tahüll, 1123) del Románico Pleno del Camino de Santiago?",
    options: [
      "El uso de sillarejo menudo, ausencia casi total de escultura en portada, decoración exterior de arquillos ciegos y bandas lombardas y esbeltas torres campanario exentas",
      "El uso exclusivo de arbotantes y bóvedas de crucería",
      "La sustitución de la piedra por ladrillo mudéjar con sebka",
      "La construcción de grandes girolas con quince capillas radiales"
    ],
    correctIndex: 0,
    explanation: "Las iglesias del valle de Boí (como San Clemente de Tahüll) siguen el foco lombardo: volúmenes prismáticos puros, torres cuadradas de vanos crecientes, arquillos ciegos bajo los aleros y decoración centrada en la pintura mural interior."
  },
  {
    id: "rma-08",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué rasgos iconográficos y formales definen el Pantocrátor del Ábside de San Clemente de Tahüll (Maestro de Tahüll, 1123)?",
    options: [
      "Un Cristo humanizado y sufriente en escorzo con luz tenebrista y paisaje naturalista",
      "Cristo en Majestad (Maiestas Domini) inscrito en mandorla, bendiciendo y sosteniendo el libro «Ego sum lux mundi», trazado con grueso contorno negro, simetría geométrica, ojos penetrantes y fondo en bandas cromáticas planas",
      "Un retrato ecuestre del obispo consagrador rodeado de ángeles barrocos",
      "Un mosaico dorado sobre fondo arquitectónico en perspectiva lineal"
    ],
    correctIndex: 1,
    explanation: "Cumbre de la pintura mural románica europea, el Maestro de Tahüll combina la abstracción simbólica (trazos negros vigorosos, bandas de color plano azul, ocre y negro, perspectiva jerárquica) con una potencia expresiva sobrecogedora."
  },
  {
    id: "rma-09",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué significa la «ley de adaptación al marco» formulada por Henri Focillon para explicar la escultura románica?",
    options: [
      "Que las figuras se deforman, estiran o repliegan voluntariamente para ajustarse a la geometría del soporte arquitectónico (tímpano, arquivolta, jamba o capitel)",
      "Que todas las estatuas debían tener una altura fija de dos metros",
      "Que la escultura se realizaba en talleres independientes sin conocer el edificio",
      "Que solo se esculpían marcos geométricos sin figuras humanas"
    ],
    correctIndex: 0,
    explanation: "En la escultura románica predomina la subordinación total a la arquitectura: las figuras sacrifican la proporción anatómica natural para acoplarse al espacio curvo del tímpano o al trapecio del capitel, a menudo con horror vacui."
  },
  {
    id: "rma-10",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué elemento rodea habitualmente al Cristo Pantocrátor en los tímpanos y ábsides románicos simbolizando a los cuatro evangelistas?",
    options: [
      "El Tetramorfos (águila de San Juan, león de San Marcos, toro de San Lucas y ángel u hombre de San Mateo)",
      "Los doce trabajos de Heracles",
      "Las cuatro virtudes cardinales del Renacimiento",
      "Los cuatro vientos de la mitología griega"
    ],
    correctIndex: 0,
    explanation: "Inspirado en el Apocalipsis y la visión de Ezequiel, el Tetramorfos rodea la mandorla o almendra mística de Cristo Juez en portadas (como Moissac o el Sarmental) y ábsides (como Tahüll)."
  },
  {
    id: "rma-11",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué función desempeñaban los relieves de las portadas y pinturas murales románicas ante una población mayoritariamente analfabeta?",
    options: [
      "Un mero adorno estético reservado a los coleccionistas",
      "Actuar como «Biblia de los pobres» (Biblia pauperum), con función didáctica, doctrinal y moralizante que instruía sobre la salvación y el Juicio Final",
      "Documentar exclusivamente hechos militares de los reyes feudales",
      "Competir con la pintura mitológica pagana de los palacios"
    ],
    correctIndex: 1,
    explanation: "Como formuló el papa Gregorio Magno, la imagen era la escritura de los iletrados: el programa iconográfico de portadas, capiteles y ábsides enseñaba la historia sagrada y advertía contra el pecado."
  },
  {
    id: "rma-12",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué piezas componen estructuralmente una gran portada abocinada románica?",
    options: [
      "Estilóbato, peristilo, metopas y frontón triangular",
      "Tímpano semicircular sobre dintel, parteluz o mainel central, arquivoltas concéntricas abocinadas y jambas laterales",
      "Alfiz rectangular, dovelas bícromas y cúpula de mocárabes",
      "Columnas salomónicas, frontón partido y balaustrada mixtilínea"
    ],
    correctIndex: 1,
    explanation: "El abocinamiento progresivo de las arquivoltas salva el gran grosor del muro románico y enmarca el tímpano, principal espacio narrativo del exterior del templo."
  },
  {
    id: "rma-13",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Cómo se resuelve la cubierta del crucero (intersección de la nave central y el transepto) en muchas iglesias románicas?",
    options: [
      "Con un cimborrio o cúpula elevada sobre trompas o pechinas que actúa como linterna e ilumina simbólicamente el altar",
      "Dejando el crucero siempre abierto al cielo sin cubierta",
      "Con una bóveda plana de hormigón armado",
      "Con un tejado horizontal adintelado de mármol"
    ],
    correctIndex: 0,
    explanation: "Las trompas (pequeñas bovedillas semicónicas en los ángulos) o pechinas permiten pasar del cuadrado del crucero al octógono del cimborrio (como en San Martín de Frómista o la Catedral de Zamora)."
  },
  {
    id: "rma-14",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué representa la «perspectiva jerárquica» en la pintura y escultura románicas?",
    options: [
      "La reducción matemática del tamaño de las figuras hacia un punto de fuga central",
      "La asignación del tamaño de cada personaje según su importancia teológica o simbólica (Cristo mayor que ángeles y apóstoles), no según su distancia óptica",
      "La representación exclusiva de edificios arquitectónicos en escorzo",
      "El difuminado atmosférico de los paisajes lejanos"
    ],
    correctIndex: 1,
    explanation: "El arte románico antepone la verdad teológica a la ilusión óptica: el Pantocrátor domina a gran escala mientras santos, profetas y donantes se escalonan en tamaños menores según su rango espiritual."
  },
  {
    id: "rma-15",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué obra maestra del tardorrománico hispano (1188, Catedral de Santiago de Compostela) marca el tránsito hacia el naturalismo y la humanización gótica?",
    options: [
      "El Pórtico de la Gloria, obra del Maestro Mateo, donde los profetas y apóstoles de las jambas dialogan y sonríen ganando volumen escultórico",
      "El Ábside de Santa María de Tahüll",
      "La Portada de las Platerías",
      "Los capiteles visigodos de San Pedro de la Nave"
    ],
    correctIndex: 0,
    explanation: "El Maestro Mateo rompe la rigidez románica dotando a figuras como el profeta Daniel de individualización, sonrisa comunicativa, pliegues fluidos y autonomía respecto al fuste de la columna."
  },
  {
    id: "rma-16",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué rasgo iconográfico distingue a la Virgen románica en talla de madera (Sedes Sapientiae) frente a la Virgen gótica posterior?",
    options: [
      "Aparece frontal, hierática e inexpresiva actuando como trono rígido del Niño Jesús (que bendice como adulto en miniatura), sin comunicación afectiva entre ambos",
      "Se inclina sonriente jugando con el Niño en postura sinuosa",
      "Aparece rodeada de nubes barrocas y querubines volando",
      "Se representa siempre de perfil en bajorrelieve"
    ],
    correctIndex: 0,
    explanation: "En la iconografía románica María es el «Trono de la Sabiduría» divina: rigidez simétrica, ausencia de gesto maternal y un Niño con rasgos adultos que sostiene el Evangelio."
  },
  {
    id: "rma-17",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué ciclo pictórico románico español (c. 1160) sobresale por su vivacidad narrativa, su fondo blanco y su célebre Calendario Agrícola en las bóvedas?",
    options: [
      "El Panteón de los Reyes de San Isidoro de León",
      "La Capilla Sixtina",
      "La Sala de los Reyes de la Alhambra",
      "La ermita de San Baudelio de Berlanga"
    ],
    correctIndex: 0,
    explanation: "Llamado la «Capilla Sixtina del Románico», el Panteón de los Reyes de León despliega escenas como la Anunciación a los pastores y los trabajos mensuales con notable agilidad narrativa y frescura cromática."
  },
  {
    id: "rma-18",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué tipo de bóveda cubre habitualmente las naves laterales de una iglesia románica mientras la nave central se cubre con bóveda de cañón?",
    options: [
      "Bóveda de arista (intersección perpendicular de dos bóvedas de cañón)",
      "Bóveda de mocárabes colgantes",
      "Cúpula de hierro y cristal",
      "Bóveda estrellada de terceletes"
    ],
    correctIndex: 0,
    explanation: "Las naves laterales románicas emplean bóvedas de arista en tramos cuadrados, más ligeras y capaces de abrir pequeños vanos laterales y equilibrar el peso de la bóveda de cañón central."
  },
  {
    id: "rma-19",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué reforma monástica del siglo XII promovió la austeridad constructiva, la eliminación de esculturas historiadas y la introducción temprana del arco apuntado en la transición al Gótico?",
    options: [
      "La Orden del Císter, impulsada por San Bernardo de Claraval",
      "La Compañía de Jesús",
      "La Escuela de la Bauhaus",
      "La Orden de Santiago"
    ],
    correctIndex: 0,
    explanation: "Frente a la opulencia decorativa cluniacense, San Bernardo exigió monasterios sobrios, desnudos y luminosos (como Poblet o Santes Creus), difundiendo soluciones técnicas protogóticas como el arco apuntado y las primeras bóvedas de crucería."
  },
  {
    id: "rma-20",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué caracteriza a la escultura del Cristo crucificado románico de cuatro clavos (como la Majestad Batlló)?",
    options: [
      "Un Cristo sufriente, desplomado, coronado de espinas y retorcido por el dolor",
      "Un Cristo triunfante sobre la muerte, vivo, con los ojos abiertos, corona real o rostro sereno, cuerpo rígido sin dolor y vestido a menudo con túnica larga (colobium)",
      "Una anatomía musculada de torsión helenística en mármol blanco",
      "Una imagen barroca con postizos de cristal y sangre"
    ],
    correctIndex: 1,
    explanation: "El Crucificado románico (Christus triumphans) proclama la divinidad victoriosa sobre el pecado y la muerte, antes de que el Gótico introdujera el patetismo humano del Cristo doliente de tres clavos."
  },

  // ==================== 7. ARTE GÓTICO (20 preguntas) ====================
  {
    id: "got-01",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué dos elementos constructivos solidarios fundamentan la revolución estructural de la catedral gótica?",
    options: [
      "El arco de medio punto y el muro macizo de sillería sin contrafuertes",
      "El arco apuntado (ojival) y la bóveda de crucería, complementados al exterior por arbotantes y contrafuertes con pináculos",
      "El dintel de mármol y la columna dórica con éntasis",
      "El hormigón romano y la cúpula semiesférica con casetones"
    ],
    correctIndex: 1,
    explanation: "El arco apuntado verticaliza los empujes y la bóveda de crucería (esqueleto de nervios diagonales + plementería ligera) concentra las cargas en puntos concretos, trasladándolas fuera mediante arbotantes y liberando al muro para abrir grandes vidrieras."
  },
  {
    id: "got-02",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué teología impulsó el abad Suger en la cabecera de la abadía de Saint-Denis (h. 1140) originando la estética lumínica del Gótico?",
    options: [
      "La teología de la luz (inspirada en el Pseudo-Dionisio Areopagita), que identifica a Dios con la Luz (Lux est Deus) y convierte las vidrieras en camino místico hacia lo divino",
      "El aniconismo estricto contrario a toda imagen o color en el templo",
      "El rechazo completo de la altura vertical en favor de criptas subterráneas",
      "El neoplatonismo pagano centrado en el desnudo clásico"
    ],
    correctIndex: 0,
    explanation: "Suger concibió la luz filtrada por las vidrieras (lux nova) como reflejo sensible de la luz divina, impulsando la desmaterialización progresiva del muro en la Île-de-France."
  },
  {
    id: "got-03",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué función mecánica exacta desempeñan el arbotante y el pináculo en el sistema de contrarresto exterior de una catedral como Amiens?",
    options: [
      "Son meros adornos escultóricos sin función estructural alguna",
      "El arbotante (arco aéreo exterior) traslada los empujes oblicuos de la bóveda central hacia el contrafuerte exento, y el pináculo añade peso vertical para estabilizar la resultante de fuerzas",
      "El arbotante sirve de acueducto interior y el pináculo de campanario",
      "Sostienen exclusivamente el peso del pavimento de la cripta"
    ],
    correctIndex: 1,
    explanation: "Gracias a esta ingeniería dinámica exterior, los muros interiores dejan de ser portantes, permitiendo elevar la nave central de Amiens hasta los 42 metros y abrir inmensos ventanales."
  },
  {
    id: "got-04",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Cómo se organiza el alzado interior tripartito de una catedral del Gótico Clásico francés (como Chartres, Reims o Amiens)?",
    options: [
      "Cripta subterránea, tribuna románica ciega y bóveda de cañón",
      "Primer piso de arcadas apuntadas sobre pilares fasciculados, segundo piso de triforio estrecho (a menudo calado) y tercer piso de gran claristorio con vidrieras",
      "Un único piso adintelado sobre columnas corintias con casetones",
      "Doble arquería bícroma superpuesta sin ventanas altas"
    ],
    correctIndex: 1,
    explanation: "El Gótico Clásico suprime la tribuna románica (ya innecesaria gracias al arbotante) y consolida el alzado tripartito verticalísimo que culmina en un enorme claristorio acristalado."
  },
  {
    id: "got-05",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué rasgos caracterizan la arquitectura de la Catedral de Amiens (iniciada en 1220 por Robert de Luzarches)?",
    options: [
      "Planta de cruz latina de gran armonía geométrica, 42 metros de altura en la nave central, claristorio y triforio calados, amplia cabecera con girola y siete capillas radiales y fachada en «H» con triple portada",
      "Planta basilical horizontal de ladrillo sin transepto ni girola",
      "Cúpula octogonal sobre tambor renacentista de doble cascarón",
      "Muros gruesos de sillarejo con bandas lombardas y ventanas saeteras"
    ],
    correctIndex: 0,
    explanation: "Amiens representa la culminación racional y ascensional del Gótico Clásico francés, donde la luz y el esqueleto pétreo alcanzan un equilibrio supremo."
  },
  {
    id: "got-06",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué transformación escultórica evidencia la Puerta del Sarmental de la Catedral de Burgos (c. 1230–1240) respecto a una portada románica?",
    options: [
      "Mantiene la rigidez antinaturalista absoluta y el horror vacui sin orden espacial",
      "Combina la iconografía clásica del Pantocrátor y Tetramorfos con un lenguaje plenamente gótico: orden compositivo claro, proporciones naturales, rostros serenos, paños sueltos y figuras de evangelistas escribiendo en pupitres realistas",
      "Sustituye todas las figuras humanas por lacería geométrica islámica",
      "Emplea el contraposto desnudo clásico en mármol pulido"
    ],
    correctIndex: 1,
    explanation: "Influida directamente por los talleres de Amiens y Reims, la Puerta del Sarmental humaniza al Cristo Maestro, organiza el tímpano con claridad escolástica y representa a los cuatro evangelistas como escribas reales en sus pupitres."
  },
  {
    id: "got-07",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Por qué la catedral gótica se identifica con el renacimiento urbano y el auge de la burguesía bajomedieval?",
    options: [
      "Porque se construye únicamente en parajes rurales aislados financiados por señores feudales",
      "Porque se alza en el corazón de la ciudad como símbolo de orgullo cívico, financiada por el obispado, la monarquía y los gremios burgueses, sirviendo de foco religioso, cultural y municipal",
      "Porque prohibía la entrada a los artesanos y comerciantes de los burgos",
      "Porque sustituyó al palacio imperial como residencia privada del rey"
    ],
    correctIndex: 1,
    explanation: "Frente al monasterio rural románico, la catedral gótica es la expresión arquitectónica de la nueva ciudad mercantil, los gremios (que costeaban vidrieras y capillas) y el pensamiento universitario escolástico."
  },
  {
    id: "got-08",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué rasgo distingue al Gótico Mediterráneo (Cataluña, Valencia y Baleares: Santa María del Mar, Catedral de Palma) frente al Gótico Clásico francés y castellano?",
    options: [
      "Mayor verticalidad extrema y doble anillo de arbotantes aéreos",
      "Tendencia a la horizontalidad, espacios unitarios diáfanos (planta de salón o naves de altura similar), soportes octogonales muy esbeltos, contrafuertes ocultos entre capillas y muros exteriores sobrios",
      "Uso exclusivo de cúpulas bulbosas sobre pechinas",
      "Ausencia total de bóvedas de crucería"
    ],
    correctIndex: 1,
    explanation: "Adaptado a la luz mediterránea y a la tradición constructiva clásica, el gótico de la Corona de Aragón prima la amplitud espacial unitaria y la claridad geométrica sobre la verticalidad vertiginosa francesa."
  },
  {
    id: "got-09",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué gran catedral castellana del siglo XIII (obra de los maestros Enrique y Juan Pérez) culmina la desmaterialización del muro en España con cerca de 1800 m² de vidrieras?",
    options: [
      "La Catedral de Santiago de Compostela",
      "La Catedral de León (Pulchra Leonina)",
      "La Catedral de Murcia",
      "La Mezquita-Catedral de Córdoba"
    ],
    correctIndex: 1,
    explanation: "Inspirada en Reims y Amiens (y en la Sainte-Chapelle), la Catedral de León lleva al límite la transparencia lumínica del gótico clásico radiante en la península ibérica."
  },
  {
    id: "got-10",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué revolución pictórica protagonizó Giotto di Bondone a comienzos del siglo XIV (Trecento italiano, Capilla Scrovegni de Padua)?",
    options: [
      "El retorno al fondo dorado plano bizantino sin profundidad",
      "La conquista del volumen escultórico mediante el modelado tonal, la creación de cajas espaciales creíbles, el paisaje rocoso y la profunda expresión psicológica y dramática de las figuras",
      "La invención de la pintura al óleo sobre lienzo en Brujas",
      "La abstracción cromática geométrica sin figuras humanas"
    ],
    correctIndex: 1,
    explanation: "Giotto rompe con la «manera griega» bizantina dotando a sus personajes de peso, gestualidad humana conmovedora (como en la Lamentación sobre Cristo muerto) y tridimensionalidad, abriendo el camino directo hacia Masaccio y el Quattrocento."
  },
  {
    id: "got-11",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué técnica pictórica perfeccionaron los primitivos flamencos del siglo XV (como Jan van Eyck) revolucionando el detallismo, la luz y la riqueza cromática?",
    options: [
      "El fresco rápido sobre cal húmeda",
      "La pintura al óleo sobre tabla aplicada en sucesivas veladuras translúcidas que permiten gradaciones lumínicas, texturas microscópicas y gran brillo cromático",
      "El mosaico de teselas vítreas doradas",
      "La acuarela sobre papel industrial"
    ],
    correctIndex: 1,
    explanation: "El aglutinante oleoso de secado lento permitió a Jan van Eyck (Matrimonio Arnolfini, Políptico de Gante) y Rogier van der Weyden fundir tonos, detallar reflejos metálicos, joyas, telas y paisajes lejanos con precisión sin precedentes."
  },
  {
    id: "got-12",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Cómo evoluciona la representación de la Virgen con el Niño y del Cristo crucificado en la escultura gótica respecto al Románico?",
    options: [
      "Se vuelven más hieráticos, rígidos y carentes de emoción",
      "Se humanizan profundamente: la Virgen sonríe y dialoga con el Niño (inclinación en S) y Cristo pasa a ser un hombre doliente clavado con tres clavos y corona de espinas",
      "Desaparecen por completo de las portadas y retablos",
      "Se esculpen exclusivamente en bronce dorado siguiendo proporciones arcaicas"
    ],
    correctIndex: 1,
    explanation: "Bajo la influencia de la espiritualidad franciscana y el humanismo bajomedieval, lo divino se acerca afectivamente al fiel: nace la ternura maternal mariana y el patetismo humano de la Pasión."
  },
  {
    id: "got-13",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué partes componen la fachada occidental canónica en «H» de una gran catedral gótica francesa (como Notre-Dame de París, Reims o Amiens)?",
    options: [
      "Un único pórtico adintelado coronado por un frontón clásico",
      "Tres cuerpos verticales (dos torres laterales rematadas o con agujas y calle central) y tres cuerpos horizontales: triple portada abocinada con gabletes, galería de reyes y gran rosetón central",
      "Un muro liso defensivo sin portadas ni ventanas",
      "Una fachada ondulada cóncavo-convexa con columnas gigantes"
    ],
    correctIndex: 1,
    explanation: "La fachada armónica en «H» traduce al exterior la estructura de tres naves interiores, equilibrando el impulso ascensional de torres, gabletes y pináculos con las bandas horizontales."
  },
  {
    id: "got-14",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué elemento ornamental triangulado corona los arcos de las portadas y ventanales góticos reforzando la sensación de verticalidad?",
    options: [
      "El gablete",
      "El alfiz",
      "El equino",
      "El cimacio"
    ],
    correctIndex: 0,
    explanation: "El gablete es un remate triangular muy apuntado (a menudo decorado con frondas o cardinas en sus rampantes) que subraya el impulso ascendente de las portadas y ventanales góticos."
  },
  {
    id: "got-15",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué característica técnica distingue a la bóveda de crucería de la bóveda de arista románica?",
    options: [
      "La bóveda de crucería se construye primero mediante un esqueleto autoportante de nervios diagonales (ojivas) y arcos perimetrales, rellenando luego los huecos con plementería ligera",
      "La bóveda de crucería carece de nervios y se realiza en hormigón macizo",
      "La bóveda de crucería solo puede cubrir espacios estrictamente circulares",
      "La bóveda de crucería exige muros más gruesos que la bóveda de cañón"
    ],
    correctIndex: 0,
    explanation: "La separación funcional entre arcos/nervios portantes y plementos de cierre aligera enormemente el peso y permite cubrir tramos rectangulares o trapezoidales (como los de las girolas)."
  },
  {
    id: "got-16",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué es el pilar fasciculado o baquetonado propio del Gótico?",
    options: [
      "Un pilar al que se adosan múltiples columnillas muy finas (baquetones) que ascienden sin interrupción para prolongarse en cada uno de los nervios de las bóvedas",
      "Un pilar cuadrado completamente liso sin molduras",
      "Una columna dórica de tambores estriados",
      "Un contrafuerte macizo situado fuera de la iglesia"
    ],
    correctIndex: 0,
    explanation: "El pilar fasciculado unifica visualmente el soporte con los nervios de la bóveda de crucería, multiplicando las líneas verticales continuas desde el suelo hasta la clave."
  },
  {
    id: "got-17",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué rasgo caracteriza al Gótico Flamígero del siglo XV (como en San Juan de los Reyes de Toledo o la Capilla del Condestable de Burgos)?",
    options: [
      "La extrema sencillez cisterciense sin decoración",
      "La profusión decorativa de curvas en forma de llama (tracerías flamígeras), arcos conopiales y carpaneles, bóvedas estrelladas complejas y heráldica monumental (Gótico Isabelino en Castilla)",
      "El retorno literal a la planta del templo griego períptero",
      "La sustitución de la piedra por acero y hormigón"
    ],
    correctIndex: 1,
    explanation: "En el siglo XV el sistema estructural gótico ya está plenamente dominado y deriva hacia el virtuosismo decorativo de nervios secundarios (terceletes, combados), arcos conopiales y exuberancia escultórica."
  },
  {
    id: "got-18",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué función civil cumplen las grandes lonjas góticas mediterráneas (como la Lonja de la Seda de Valencia o la de Palma)?",
    options: [
      "Servir de palacios comerciales de contratación mercantil, mostrando la pujanza económica de la burguesía en salas diáfanas con columnas helicoidales",
      "Albergar reliquias de mártires en criptas subterráneas",
      "Funcionar como teatros de ópera cortesana",
      "Sustituir a las murallas urbanas como cuarteles de artillería"
    ],
    correctIndex: 0,
    explanation: "La arquitectura civil gótica (ayuntamientos, lonjas, atarazanas y palacios urbanos) demuestra que el estilo trascendió la catedral para simbolizar el poder mercantil y ciudadano."
  },
  {
    id: "got-19",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué célebre detalle del Matrimonio Arnolfini (Jan van Eyck, 1434) demuestra el virtuosismo óptico y la conciencia intelectual del pintor flamenco?",
    options: [
      "El fondo dorado bizantino sin ninguna perspectiva",
      "El espejo convexo del fondo que refleja la habitación desde atrás —incluyendo al propio pintor como testigo— bajo la firma latina «Johannes de Eyck fuit hic 1434»",
      "La pincelada gruesa e impastada aplicada con espátula al aire libre",
      "La fragmentación cubista simultánea de los rostros"
    ],
    correctIndex: 1,
    explanation: "El espejo convexo amplía ilusoriamente el espacio interior, incorpora al artista dentro del cuadro como testigo documental y refleja el dominio absoluto de la luz y del simbolismo oculto flamenco."
  },
  {
    id: "got-20",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué función cumple el rosetón en la fachada y el transepto de la catedral gótica?",
    options: [
      "Sostener el peso central de las torres gemelas",
      "Actuar como gran ventanal circular calado con tracería radial y vidrieras polícromas que inunda de luz simbólica la nave y evoca la rueda cósmica y la Virgen (Rosa Mística)",
      "Servir de reloj solar exterior sin vidrio",
      "Evacuar el humo de las velas litúrgicas"
    ],
    correctIndex: 1,
    explanation: "El rosetón (como los de Notre-Dame de París, Chartres, Amiens o León) culmina la arquitectura de la luz gótica combinando geometría radial de piedra y simbolismo teológico."
  }
];
