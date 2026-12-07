// Banco de preguntas tipo test por estilo o global (Modalidad 2 del módulo de tests PAU)
// Todas las preguntas incluyen explicación razonada de la respuesta correcta y descarte de distractores

export const QUIZ_QUESTIONS = [
  {
    id: "q1",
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
    explanation: "Correcta: los refinamientos ópticos (curvatura convexa del estilóbato, éntasis e inclinación interna de las columnas) compensan las ilusiones ópticas para que el edificio parezca perfectamente rectilíneo y armónico. Se descartan las demás porque el templo griego es estrictamente arquitrabado (no abovedado) y tales tallas aumentaban la complejidad y el coste técnico."
  },
  {
    id: "q2",
    periodId: "griego",
    styleLabel: "Arte griego",
    question: "¿Qué rasgo escultórico distingue al Laocoonte y sus hijos respecto al Doríforo de Policleto?",
    options: [
      "El dramatismo patético, la composición abierta en diagonal y la torsión anatómica propia del helenismo frente al contraposto sereno clásico",
      "La frontalidad rígida arcaica y la sonrisa eginética propia del siglo VI a. C.",
      "El empleo del bronce fundido en lugar del mármol tallado",
      "La ausencia total de expresión facial en el rostro de Laocoonte"
    ],
    correctIndex: 0,
    explanation: "Correcta: el Laocoonte encarna el pathos helenístico de la escuela de Rodas mediante diagonales tensas, musculatura explosiva y angustia visible, frente al equilibrio matemático y la contención clásica del Doríforo. Se descartan las demás porque no pertenece al arcaísmo, está tallado en mármol y exhibe máximo dramatismo facial."
  },
  {
    id: "q3",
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
    explanation: "Correcta: el Coliseo aplica la gradación visual clásica del más robusto abajo al más ligero arriba (toscano, jónico, corintio y muro con pilastras corintias), fundiendo el sistema abovedado romano con la gramática ornamental griega. Las demás opciones introducen órdenes anacrónicos (salomónico, herradura, arbotantes) o ignoran la gradación."
  },
  {
    id: "q4",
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
    explanation: "Correcta: el teatro romano (y en especial el de Carthago Nova, c. 5–1 a. C.) reduce la orchestra a semicírculo, cierra el conjunto con un monumental scaenae frons de doble orden corintio y emplea bóvedas de opus caementicium en los extremos del graderío. Las demás opciones contradicen tanto su tipología como sus restos conservados."
  },
  {
    id: "q5",
    periodId: "paleocristiano-bizantino",
    styleLabel: "Arte bizantino",
    question: "¿Qué solución constructiva permite a Antemio de Tralles e Isidoro de Mileto sustentar la gran cúpula circular de Santa Sofía sobre una planta cuadrada?",
    options: [
      "Cuatro grandes pechinas (triángulos esféricos invertidos) reforzadas longitudinalmente por dos semicúpulas y exedras",
      "Un sistema exterior de arbotantes apuntados y pináculos propios del siglo XIII",
      "Un techo adintelado de madera oculto tras un falso casquete de yeso",
      "Una doble arquería superpuesta de arcos de herradura y medio punto"
    ],
    correctIndex: 0,
    explanation: "Correcta: la pechina es la solución bizantina canónica para transitar del cuadrado al círculo y trasladar el peso a los cuatro grandes pilares, asistida por semicúpulas axiales. Arbotantes (gótico), artesonado de madera y doble arquería (Mezquita de Córdoba) corresponden a otras tradiciones."
  },
  {
    id: "q6",
    periodId: "prerromanico",
    styleLabel: "Arte prerrománico",
    question: "¿Por qué se considera Santa María del Naranco un precedente técnico directo de la arquitectura románica?",
    options: [
      "Porque aboveda íntegramente sus dos pisos con bóveda de cañón reforzada mediante arcos fajones contrarrestados al exterior por contrafuertes",
      "Porque emplea bóvedas de crucería estrelladas y grandes rosetones acristalados",
      "Porque adopta una planta hipóstila islámica orientada hacia el muro de la qibla",
      "Porque introduce el hormigón armado en voladizo sobre un salto de agua"
    ],
    correctIndex: 0,
    explanation: "Correcta: en el periodo ramirense asturiano (842–848), el aula regia del Naranco articula el sistema de bóveda de cañón con arcos fajones y contrafuertes exteriores estriados dos siglos antes del pleno románico. Las demás opciones pertenecen al gótico, al arte islámico y al siglo XX."
  },
  {
    id: "q7",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico",
    question: "¿Qué revela el fragmento pictórico de La flautista de Santa Clara la Real (Murcia) sobre el uso de imágenes en al-Ándalus?",
    options: [
      "Que en los recintos civiles y palacios islámicos existió pintura figurativa cortesana frente a la prohibición de imágenes en los edificios religiosos",
      "Que la pintura religiosa de las mezquitas andalusíes empleaba habitualmente escenas musicales figuradas",
      "Que la perspectiva lineal matemática del Quattrocento ya se aplicaba en Murcia en el siglo XII",
      "Que los almorávides impusieron el óleo sobre lienzo como técnica oficial en al-Ándalus"
    ],
    correctIndex: 0,
    explanation: "Correcta: la interdicción coránica de la figuración se aplicaba estrictamente en mezquitas y ámbitos sagrados, pero los palacios civiles (como el del emir Ibn Mardanis en Murcia o la Alhambra) acogían ciclos figurativos principescos. Además, la pieza es pintura plana al temple sobre estuco sin perspectiva lineal."
  },
  {
    id: "q8",
    periodId: "islamico-mudejar",
    styleLabel: "Arte islámico",
    question: "¿Qué solución estructural idearon los maestros de la Mezquita de Córdoba para ganar altura y luminosidad en la sala de oración (haram)?",
    options: [
      "Un sistema de doble arquería superpuesta con arcos de herradura inferiores de entibo y arcos de medio punto superiores sobre pilares, con bicromía de piedra y ladrillo",
      "Grandes bóvedas de arista romanas apoyadas sobre muros continuos sin columnas",
      "Pilares fasciculados góticos y vidrieras corridas en el claristorio",
      "Una única cúpula semiesférica de 43 metros con óculo central"
    ],
    correctIndex: 0,
    explanation: "Correcta: al reutilizar fustes romanos y visigodos de escasa altura, los constructores omeyas superpusieron pilares sobre las columnas enlazados mediante arcos de herradura y arcos de medio punto, inspirándose en el acueducto de los Milagros de Mérida."
  },
  {
    id: "q9",
    periodId: "romanico",
    styleLabel: "Arte románico",
    question: "¿Qué rasgos formales caracterizan el Pantocrátor del ábside de San Clemente de Tahüll?",
    options: [
      "Contornos negros marcados, colores planos saturados, simetría rígida, frontalidad, perspectiva jerárquica y ausencia de profundidad naturalista",
      "Sfumato atmosférico, perspectiva aérea y pincelada suelta al óleo sobre lienzo",
      "Tenebrismo diagonal y tipos humanos tomados de la calle sin idealización",
      "Descomposición geométrica cubista en facetas monocromas"
    ],
    correctIndex: 0,
    explanation: "Correcta: la pintura mural románica concibe la imagen como símbolo teológico eterno («texto en imágenes»), priorizando la claridad expresiva y jerárquica sobre la mímesis anatómica o espacial. Las demás opciones corresponden al Renacimiento, Barroco y Cubismo."
  },
  {
    id: "q10",
    periodId: "gotico",
    styleLabel: "Arte gótico",
    question: "¿Qué elemento constructivo permitió a la Catedral de Amiens sustituir los gruesos muros portantes románicos por inmensas vidrieras?",
    options: [
      "La combinación de arco apuntado, bóveda de crucería nervada y sistema exterior de arbotantes que trasladan los empujes a contrafuertes exentos",
      "El uso exclusivo de techumbres planas de madera sin empujes laterales",
      "La construcción de muros de seis metros de espesor en hormigón romano",
      "La eliminación completa del transepto y de la cabecera con girola"
    ],
    correctIndex: 0,
    explanation: "Correcta: el esqueleto dinámico gótico concentra las cargas en puntos concretos y canaliza los empujes laterales hacia el exterior mediante arbotantes y contrafuertes coronados por pináculos, liberando al muro de su función portante."
  },
  {
    id: "q11",
    periodId: "quattrocento",
    styleLabel: "Renacimiento: Quattrocento",
    question: "¿Cómo resolvió Filippo Brunelleschi el cierre de la cúpula octogonal de Santa María de las Flores sin cimbras apoyadas en el suelo?",
    options: [
      "Mediante una estructura autoportante de perfil apuntado y doble cascarón hueco con ladrillos en espina de pez, nervios de piedra y linterna superior",
      "Fundiendo un casquete monolítico de acero remachado traído de Francia",
      "Rellenando temporalmente toda la nave central con arena hasta la clave",
      "Reduciendo el diámetro del tambor a menos de diez metros con arcos de herradura"
    ],
    correctIndex: 0,
    explanation: "Correcta: el doble cascarón ligero, el trazado apuntado de quinto agudo, la fábrica en espina de pez (spina pesce) y las cadenas perimetrales permitieron levantar la cúpula de 45 metros sin cimbra interior continua."
  },
  {
    id: "q12",
    periodId: "quattrocento",
    styleLabel: "Renacimiento: Quattrocento",
    question: "¿Cuál es la principal aportación pictórica de Masaccio en El tributo de la moneda de la Capilla Brancacci?",
    options: [
      "La aplicación sistemática de la perspectiva lineal cónica con punto de fuga único en Cristo, volumen escultórico por claroscuro y coherencia lumínica real",
      "El abandono del espacio tridimensional en favor del fondo dorado plano bizantino",
      "La introducción de la técnica del dripping y la composición all-over",
      "La representación exclusiva de temas mitológicos paganos con línea ondulante sin volumen"
    ],
    correctIndex: 0,
    explanation: "Correcta: Masaccio traslada a la pintura los hallazgos de Brunelleschi y Donatello, construyendo un espacio racional mensurable con luz coherente y peso corporal real; la opción cuarta describiría parcialmente a Botticelli, no a Masaccio."
  },
  {
    id: "q13",
    periodId: "cinquecento",
    styleLabel: "Renacimiento: Cinquecento",
    question: "¿Qué rasgo convierte El Juicio Final de Miguel Ángel en la Capilla Sixtina en manifiesto fundacional del Manierismo?",
    options: [
      "La ruptura de la perspectiva estática mediante una composición rotatoria y centrífuga, escorzos violentos, anatomías hipertrofiadas y angustia trágica (terribilità)",
      "El retorno a la estricta simetría serena, la luz diáfana y la arquitectura fingida de la Estancia de la Signatura",
      "La desaparición total del desnudo humano en toda la superficie del muro",
      "El empleo del óleo sobre lienzo de pequeño formato para uso doméstico privado"
    ],
    correctIndex: 0,
    explanation: "Correcta: pintado tras el Saqueo de Roma (1527) y la Reforma, El Juicio Final rompe deliberadamente el equilibrio clásico del Alto Renacimiento (incluso el de la propia bóveda sixtina), prescinde de marcos arquitectónicos y despliega torsiones manieristas y terribilità."
  },
  {
    id: "q14",
    periodId: "cinquecento",
    styleLabel: "Renacimiento: Cinquecento",
    question: "¿Qué significado histórico e iconográfico encierra el Retrato de Isabel de Valois sosteniendo una miniatura de Felipe II de Sofonisba Anguissola?",
    options: [
      "Expresa la lealtad conyugal y la alianza dinástica hispano-francesa dentro del retrato cortesano de aparato, reivindicando a la vez el talento de una pintora en la corte de Felipe II",
      "Es una escena mitológica ovidiana pintada al fresco en el Palacio Farnesio",
      "Representa una alegoría burlesca contra la monarquía de los Habsburgo",
      "Es una obra neoclásica encargada durante la Revolución francesa"
    ],
    correctIndex: 0,
    explanation: "Correcta: la miniatura del rey y el apoyo sobre la columna (fortaleza) codifican la alianza política de Cateau-Cambrésis y la dignidad regia, en una obra clave de la recuperación historiográfica de Sofonisba Anguissola en el Museo del Prado."
  },
  {
    id: "q15",
    periodId: "barroco",
    styleLabel: "Barroco",
    question: "¿Qué oposición estética fundamental ilustra la comparativa PAU entre La vocación de San Mateo (Caravaggio) y El triunfo de Baco y Ariadna (Annibale Carracci)?",
    options: [
      "El naturalismo tenebrista de luz dramática y tipos populares frente al clasicismo idealizado, luminoso y mitológico de la escuela boloñesa",
      "El arte románico simbólico frente a la vidriera gótica francesa",
      "El cubismo analítico monocromo frente al cubismo sintético con collage",
      "La arquitectura racionalista frente a la arquitectura orgánica del siglo XX"
    ],
    correctIndex: 0,
    explanation: "Correcta: ambas obras se pintan en Roma hacia 1597–1600 superando el Manierismo por caminos opuestos: Caravaggio apuesta por el tenebrismo y la crudeza de lo real en una capilla pública, mientras Carracci defiende la Idea del bello, el fresco luminoso y el clasicismo cortesano."
  },
  {
    id: "q16",
    periodId: "barroco",
    styleLabel: "Barroco",
    question: "¿Qué significa el concepto de bel composto aplicado a El éxtasis de Santa Teresa de Gian Lorenzo Bernini?",
    options: [
      "La integración unitaria y teatral de arquitectura, escultura, mármoles polícromos, pintura y luz natural dirigida en un único espacio escenográfico",
      "La prohibición estricta de mezclar escultura en mármol con arquitectura en las iglesias contrarreformistas",
      "La técnica de madera policromada con estofado exclusiva de la imaginería murciana",
      "La repetición mecánica en serigrafía propia del Pop Art"
    ],
    correctIndex: 0,
    explanation: "Correcta: en la Capilla Cornaro Bernini funde arquitectura, escultura, bronce dorado, frescos y una ventana oculta con palcos laterales para sumergir al fiel en la experiencia mística. El estofado sobre madera corresponde a la imaginería española (como Salzillo)."
  },
  {
    id: "q17",
    periodId: "barroco",
    styleLabel: "Barroco",
    question: "¿Qué rasgo distingue al Imafronte de la Catedral de Murcia diseñado por Jaime Bort (1736–1754)?",
    options: [
      "Su concepción como gran fachada-retablo pétrea de planta mixtilínea cóncavo-convexa con columnas corintias gigantes y potente contraste claroscuro",
      "Su sobriedad herreriana desornamentada de líneas estrictamente rectas sin esculturas",
      "Su estructura metálica de hierro pudelado y vidrio vista al exterior",
      "Su fachada plana de ladrillo mudéjar sin órdenes clásicos"
    ],
    correctIndex: 0,
    explanation: "Correcta: Jaime Bort fusiona la tradición hispánica de la fachada-retablo con la movilidad cóncavo-convexa del Barroco romano (Bernini y Borromini) y la elegancia ornamental del siglo XVIII."
  },
  {
    id: "q18",
    periodId: "barroco",
    styleLabel: "Barroco",
    question: "¿Cómo transforma Diego Velázquez la tradición mitológica en Las hilanderas (La fábula de Aracne)?",
    options: [
      "Integando el mito ovidiano en una escena cotidiana de taller en penumbra con una estancia iluminada al fondo, perspectiva aérea y captación óptica del movimiento en la rueca",
      "Representando a Atenea y Aracne sobre un fondo dorado sin profundidad espacial",
      "Aplicando contornos cerrados neoclásicos y luz fría uniforme sin manchas sueltas",
      "Eliminando toda referencia al mito clásico para pintar únicamente un bodegón"
    ],
    correctIndex: 0,
    explanation: "Correcta: Velázquez disfraza la competición mitológica entre Atenea y Aracne como escena del taller de Santa Isabel en primer término, revelando el desenlace del mito frente al tapiz de El rapto de Europa al fondo."
  },
  {
    id: "q19",
    periodId: "neoclasicismo-goya",
    styleLabel: "Neoclasicismo y Goya",
    question: "¿En qué se diferencia espacial y psicológicamente La familia de Carlos IV (Goya) de su modelo directo Las Meninas (Velázquez)?",
    options: [
      "Goya sustituye la profunda atmósfera aérea velazqueña por un friso apretado y plano contra el muro, aplicando una luz cruda que desvela sin idealización a los personajes",
      "Goya elimina completamente su autorretrato de la composición",
      "Goya representa a los reyes reflejados únicamente en un espejo al fondo",
      "Goya emplea el temple plano medieval sobre tabla dorada"
    ],
    correctIndex: 0,
    explanation: "Correcta: aunque Goya rinde homenaje a Velázquez situándose tras el lienzo a la izquierda, comprime el espacio en un friso frontal y despliega un realismo psicológico implacable sobre la familia real."
  },
  {
    id: "q20",
    periodId: "romanticismo-realismo",
    styleLabel: "Romanticismo y Realismo",
    question: "¿Qué recurso compositivo emplea Caspar David Friedrich en El caminante sobre el mar de nubes para implicar emocionalmente al espectador?",
    options: [
      "Sitúa al viajero de espaldas (Rückenfigur) en el eje central sobre un risco, haciendo que el espectador mire la inmensidad sublime a través de sus ojos",
      "Representa a treinta personajes contemporáneos en un taller urbano cerrado",
      "Fragmenta la montaña en facetas geométricas monocromas sin horizonte",
      "Coloca un pelotón de fusilamiento en diagonal a la derecha del cuadro"
    ],
    correctIndex: 0,
    explanation: "Correcta: la Rückenfigur romántica invita a la identificación subjetiva con el individuo solitario ante lo sublime natural, en abierto contraste con el realismo social coral de Courbet."
  },
  {
    id: "q21",
    periodId: "impresionismo-postimpresionismo",
    styleLabel: "Impresionismo y Postimpresionismo",
    question: "¿Por qué se considera a Paul Cézanne (Bodegón: manzanas y naranjas) el puente decisivo hacia el Cubismo?",
    options: [
      "Porque reconstruye los volúmenes mediante planos geométricos de color y combina múltiples puntos de vista simultáneos rompiendo la perspectiva lineal única",
      "Porque emplea únicamente el color negro y el blanco en formato mural antibélico",
      "Porque renuncia por completo a pintar objetos reconocibles usando dripping",
      "Porque vuelve al dibujo académico lineal y la mitología clásica de David"
    ],
    correctIndex: 0,
    explanation: "Correcta: Cézanne supera la fugacidad impresionista buscando solidez estructural, modulando el volumen mediante pinceladas constructivas de color e inclinando los planos con perspectiva múltiple, base directa del Cubismo."
  },
  {
    id: "q22",
    periodId: "vanguardias-moderna",
    styleLabel: "Vanguardias y arte moderno",
    question: "¿Cuál es la diferencia fundamental entre el cubismo analítico (La joven de la mandolina, Picasso) y el cubismo sintético (La mesa del músico, Juan Gris)?",
    options: [
      "El analítico fragmenta el objeto en diminutas facetas monocromas casi ilegibles; el sintético recompone con planos amplios, recupera el color vivo e introduce el collage",
      "El analítico emplea serigrafías pop de colores estridentes y el sintético utiliza pintura al fresco",
      "El analítico pertenece al siglo XVIII y el sintético al siglo XXI",
      "No existe ninguna diferencia estilística ni cromática entre ambas fases"
    ],
    correctIndex: 0,
    explanation: "Correcta: frente a la descomposición monocroma y hermética de 1910 (analítico), el cubismo sintético (1913–1914) selecciona los rasgos esenciales del objeto en planos claros, reintroduce el color y añade papeles pegados (papier collé / collage)."
  },
  {
    id: "q23",
    periodId: "vanguardias-moderna",
    styleLabel: "Vanguardias y arte moderno",
    question: "¿Qué contraste esencial enfrenta al Pabellón de Barcelona (Mies van der Rohe) con la Casa de la Cascada (Frank Lloyd Wright)?",
    options: [
      "El racionalismo de acero, vidrio, planta libre y pureza geométrica abstracta frente a la arquitectura orgánica que ancla voladizos de hormigón y piedra local sobre el paisaje natural",
      "El historicismo neogótico frente a la arquitectura del hierro del siglo XIX",
      "El barroco clasicista frente al barroco dinámico romano",
      "Ambos edificios rechazan el uso de grandes ventanales y cubiertas planas"
    ],
    correctIndex: 0,
    explanation: "Correcta: ambos pertenecen al Movimiento Moderno y emplean planta abierta y horizontales limpias, pero Mies encarna el purismo racionalista («menos es más») y Wright la integración orgánica viva con la topografía y el agua."
  },
  {
    id: "q24",
    periodId: "vanguardias-moderna",
    styleLabel: "Vanguardias y arte contemporáneo",
    question: "¿Qué ruptura conceptual introduce Marcel Duchamp en 1917 con La fuente (ready-made)?",
    options: [
      "Desplaza el valor artístico desde la destreza manual (arte retiniano) hacia la elección intelectual del artista y el contexto institucional que legitima un objeto industrial cotidiano",
      "Perfecciona el modelado del mármol clásico mediante el canon de siete cabezas",
      "Inaugura la pintura al aire libre con pinceladas yuxtapuestas de colores puros",
      "Propone recuperar el retablo barroco en madera estofada"
    ],
    correctIndex: 0,
    explanation: "Correcta: el ready-made dadaísta transforma un urinario industrial en obra de arte al desvincularlo de su uso práctico, rotarlo, firmarlo y exhibirlo, fundando el arte conceptual contemporáneo."
  }
];
