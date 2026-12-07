// Recorrido cronológico y estilístico completo (14 bloques) + esquemas conceptuales interactivos en SVG
// Ortotipografía estricta: sentence case y minúscula tras dos puntos salvo nombre propio

export const PERIODS = [
  {
    id: "griego",
    name: "Arte griego (y precedente paleolítico)",
    chronology: "c. 15 000 a. C. (Altamira) · siglos VIII–I a. C. (Grecia)",
    pauTopic: "Tema PAU 1: el templo griego · Tema complementario: la escultura griega clásica",
    linkedTopicIds: ["tema1", "comp_griega"],
    context: "La cultura griega se gesta en la cuenca del Egeo, la península balcánica, las costas de Asia Menor y las colonias de la Magna Grecia (sur de Italia y Sicilia). Su geografía fragmentada propició la organización en ciudades-estado independientes (polis), culminando en la democracia ateniense del siglo V a. C. (Siglo de Pericles) tras las victorias sobre Persia en las Guerras Médicas. Frente al colosalismo teocrático egipcio y mesopotámico, Grecia formula un humanismo antropocéntrico sintetizado por Protágoras («el hombre es la medida de todas las cosas»), el tránsito del mito al logos filosófico y una religión de dioses a escala humana. La belleza no se entiende como mero ornamento, sino como cosmos —orden racional, armonía matemática, symmetria y proporción modular— unido a la virtud cívica (kalokagathia). En el canon PAU de la Región de Murcia se incluye además la Cueva de Altamira (Paleolítico superior) como origen del arte figurativo polícromo.",
    keys: [
      "Antropocentrismo y escala humana: el edificio y la estatua se conciben para la percepción proporcionada del ciudadano libre.",
      "Racionalidad matemática y canon: la belleza reside en la relación proporcional entre las partes y el conjunto (symmetria).",
      "Refinamientos ópticos: corrección deliberada de las ilusiones visuales causadas por la distancia y la luz solar mediterránea.",
      "Polítesis estilística en tres grandes fases: arcaísmo geométrico, equilibrio clásico (ethos) y dramatismo helenístico (pathos).",
      "Policromía original hoy perdida: templos y esculturas se pintaban con rojos, azules, ocres y dorados para destacar relieves."
    ],
    architecture: "Sistema estrictamente arquitrabado o adintelado (sin arcos ni bóvedas monumentales) ejecutado en piedra caliza y mármol blanco (Pentélico) mediante sillares regulares colocados a hueso (aparejo isódomo) con grapas metálicas. Se codifica en tres órdenes arquitectónicos: el dórico (sin basa, fuste estriado en arista viva con éntasis, capitel de collarino, equino y ábaco, arquitrabe liso y friso de triglifos y metopas), el jónico (basa ática de toros y escocias, fuste esbelto de arista roma, capitel de volutas, arquitrabe en tres platabandas y friso corrido) y el corintio (capitel en campana con doble fila de hojas de acanto y caulículos). El templo —heredero del megaron micénico— es la morada de la estatua divina (agalma) con pronaos, naos o cella y opistodomo sobre crepidoma y estilóbato; los rituales se celebraban en el altar exterior. Destacan las correcciones ópticas del Partenón (curvatura del estilóbato, éntasis, inclinación interna de columnas y menor intercolumnio en las esquinas). Además del templo destacan teatros excavados en ladera (Epidauro), santuarios panhelénicos y ágoras.",
    sculpture: "Recorre una evolución continua hacia el naturalismo idealizado en mármol de Paros/Pentélico, bronce fundido a la cera perdida y estatuaria crisoelefantina (oro y marfil). En la época arcaica (siglos VII–VI a. C.) los kuroi desnudos y korai vestidas mantienen frontalidad, rigidez geométrica y sonrisa arcaica. El estilo severo (480–450 a. C.) rompe el hieratismo (Efebo de Critios, Auriga de Delfos, Bronces de Riace) y da paso al Discóbolo de Mirón. En el pleno clasicismo del siglo V a. C., Policleto formula el contraposto (equilibrio cruzado de pierna activa/pasiva y báscula de caderas y hombros) y el canon de siete cabezas (Doríforo), mientras Fidias dirige el programa del Partenón y perfecciona la técnica de los paños mojados. En el siglo IV a. C. el ethos cede ante el pathos y la gracia: Praxíteles crea la curva praxiteliana y el primer desnudo femenino (Afrodita de Cnido), Escopas intensifica la tensión dramática y Lisipo estiliza el canon a ocho cabezas abriendo la figura al espacio (Apoxiomeno). En el helenismo (siglos III–I a. C.) triunfan el realismo expresivo, el movimiento helicoidal y el patetismo trágico (Laocoonte y sus hijos, Victoria de Samotracia, Altar de Pérgamo).",
    painting: "Perdida casi por completo la gran pintura mural descrita por las fuentes (Polignoto, Zeuxis, Parrasio y Apeles), su evolución se rastrea en la cerámica ática de figuras negras (Exequias) y figuras rojas (Eufronio, Duris), que evidencian la conquista progresiva del escorzo, el volumen lineal, la expresividad facial y el sombreado, junto a los mosaicos helenísticos de guijarros y teselas.",
    evolution: "1. Periodo arcaico (siglos VII–VI a. C.): fijación de los órdenes dórico y jónico (Paestum, Éfeso) y escultura de kuroi/korai. 2. Estilo severo y pleno clasicismo (siglo V a. C.): hegemonía de Atenas, reconstrucción de la Acrópolis (Partenón, Erecteion, Atenea Niké) y madurez de Mirón, Policleto y Fidias. 3. Clasicismo tardío (siglo IV a. C.): crisis de la polis, humanización íntima y canon esbelto con Praxíteles, Escopas y Lisipo. 4. Periodo helenístico (323–31 a. C.): monarquías sucesoras de Alejandro, colosalismo corintio, urbanismo escenográfico y dramatismo escultórico en Rodas, Pérgamo y Alejandría.",
    focuses: "Atenas (Acrópolis), Olimpia, Delfos, Epidauro, Paestum, Éfeso, Pérgamo, Rodas y Alejandría. Autores: Ictino, Calícrates, Mnesicles, Fidias, Mirón, Policleto, Praxíteles, Escopas, Lisipo y Agesandro, Polidoro y Atenodoro.",
    schemaId: "ordenes-clasicos"
  },
  {
    id: "romano",
    name: "Arte romano",
    chronology: "Siglos III a. C. – V d. C.",
    pauTopic: "Tema PAU 2: arquitectura y urbanismo en Roma · Tema complementario: la escultura romana",
    linkedTopicIds: ["tema2", "comp_romana"],
    context: "La expansión de Roma desde la República (509–27 a. C.) hasta el Imperio (27 a. C. – 476 d. C.) articula un Estado centralizado, jurídico y urbano en torno al Mare Nostrum. Frente al idealismo filosófico griego, la mentalidad romana es pragmática, ingenieril y propagandística: el arte y la ciudad sirven para cohesionar a una sociedad de masas, romanizar las provincias y legitimar la autoridad del Senado y del emperador (Pax Romana). Roma fusiona de forma ecléctica la ingeniería etrusca (arco, bóveda, podio y realismo funerario) con la gramática ornamental helenística, siguiendo la tríada formulada por Marco Vitruvio en De architectura: firmitas (solidez), utilitas (funcionalidad) y venustas (belleza).",
    keys: [
      "Pragmatismo, utilidad pública y propaganda estatal al servicio de la romanización y la gloria imperial.",
      "Revolución constructiva mediante el opus caementicium (hormigón romano con puzolana) y el ladrillo cocido (opus testaceum).",
      "Dominio del sistema abovedado (arco de medio punto, bóveda de cañón, bóveda de arista y cúpula semiesférica) y protagonismo del espacio interior.",
      "Superposición ornamental de órdenes clásicos en fachadas pantalla y creación de los órdenes toscano y compuesto.",
      "Originalidad escultórica en dos géneros cívicos: el retrato fisonómico individualizado y el relieve histórico narrativo continuo."
    ],
    architecture: "La invención del hormigón romano (opus caementicium), revestido con aparejos de piedra o ladrillo (opus quadratum, incertum, reticulatum, testaceum) y chapado en mármol, permitió salvar luces inmensas y crear espacios interiores diáfanos sin precedentes (cúpula de 43,30 m con casetones y óculo del Panteón de Roma). Los órdenes griegos adquieren función decorativa adosada al muro (superposición toscano-jónico-corintio del Coliseo). El urbanismo sigue la retícula ortogonal heredada del campamento militar (castrum) en torno al cardo maximus (norte-sur), el decumanus maximus (este-oeste) y el foro en su cruce. Sus tipologías abarcan: templos pseudoperípteros sobre podio con escalinata frontal (Maison Carrée) y circulares (Panteón); basílicas judiciales y comerciales (Majencio); arquitectura de espectáculos exenta (teatros como Cartagena y Mérida, anfiteatros como el Coliseo y circos); termas con circuito hidráulico e hipocausto (Caracalla); monumentos conmemorativos (arcos de triunfo y columnas historiadas como la de Trajano); obras de ingeniería (calzadas, puentes como Alcántara y acueductos como Segovia); y vivienda (domus con atrio y peristilo, insulae y villae).",
    sculpture: "Se fundamenta en la dialéctica entre el realismo etrusco-republicano —nacido del ius imaginum y las máscaras funerarias de cera (imagines maiorum) que exaltaban la gravitas y la dignitas patricia— y la idealización helenística. El retrato adopta tipologías togadas, toracatas, apoteósicas y ecuestres, evolucionando del verismo implacable republicano (Togado Barberini) al clasicismo propagandístico augusteo (Augusto de Prima Porta), el realismo vital y uso del trépano flavio, la mirada grabada a cincel y barba filosófica de los Antoninos (Marco Aurelio ecuestre), la tensión expresiva del siglo III (Caracalla) y el hieratismo geométrico tardoimperial (Coloso de Constantino). El relieve histórico narrativo documenta campañas y ceremonias en secuencia continua combinando distintos planos de profundidad: Ara Pacis Augustae, relieves del Arco de Tito, friso helicoidal de 200 metros de la Columna de Trajano (Apolodoro de Damasco) y frisos jerárquicos del Arco de Constantino.",
    painting: "Pintura mural al fresco conservada de modo excepcional en Pompeya y Herculano, clasificada por August Mau en cuatro estilos: primer estilo (incrustación imitando mármoles), segundo estilo (arquitectónico e ilusionista en perspectiva), tercer estilo (ornamental con fondos planos y arquitecturas irreales) y cuarto estilo (escenográfico y teatral). Junto a ella destacan los retratos funerarios de El Fayum y el mosaico polícromo de teselas (opus tessellatum y opus vermiculatum).",
    evolution: "1. Época republicana (siglos III–I a. C.): ingeniería pragmática, templos sobre podio y retrato verista patricio. 2. Alto Imperio augusteo y julio-claudio (27 a. C. – 68 d. C.): clasicismo propagandístico (Ara Pacis, Augusto de Prima Porta, Teatro de Cartagena). 3. Dinastías Flavia y Antonina (69–192 d. C.): máxima audacia constructiva y monumentalidad urbana (Coliseo, Panteón, Columna de Trajano, Acueducto de Segovia, Marco Aurelio). 4. Bajo Imperio (siglos III–V d. C.): crisis política, gigantismo (Termas de Caracalla, Basílica de Majencio) y tránsito hacia el hieratismo anticlásico que anuncia el arte medieval.",
    focuses: "Roma, Pompeya, Herculano, Nîmes, Mérida, Segovia, Tarraco, Alcántara y Carthago Nova (Cartagena). Autores destacados: Marco Vitruvio Polión (tratadista) y Apolodoro de Damasco.",
    schemaId: "plantas-historicas"
  },
  {
    id: "paleocristiano-bizantino",
    name: "Arte paleocristiano y bizantino",
    chronology: "Siglos III – XV",
    pauTopic: "Transición tardoantigua y consolidación de la estética cristiana",
    linkedTopicIds: [],
    context: "El arte paleocristiano se desarrolla primero en la clandestinidad de las catacumbas y tituli domésticos (siglos III–IV) y alcanza carácter público y monumental tras el Edicto de Milán (313, Constantino) y la declaración del cristianismo como religión oficial por Teodosio (Edicto de Tesalónica, 380). Al caer el Imperio romano de Occidente (476), el Imperio de Oriente (Bizancio) consolida en Constantinopla una civilización teocrática basada en el cesaropapismo —unidad de poder político y religioso en el basileus—, cuyo primer gran apogeo se produce bajo el emperador Justiniano I (527–565) antes de irradiar su estética por Italia, los Balcanes y Rusia.",
    keys: [
      "Adaptación de tipologías civiles romanas (basílica y edificios centralizados) a las necesidades litúrgicas cristianas.",
      "Sistemas de cúpulas sobre pechinas y bóvedas ligeras de ladrillo hueco para crear espacios diáfanos e ingrávidos.",
      "Desmaterialización lumínica mediante mármoles polícromos, capiteles labrados a trépano y mosaicos de teselas vítreas doradas.",
      "Superación del naturalismo clásico en favor del simbolismo teológico, la frontalidad, la isocefalia y la perspectiva jerárquica.",
      "Codificación iconográfica cristiana duradera: Cristo Pantocrátor, Theotokos, cortejo imperial y símbolos crípticos paleocristianos."
    ],
    architecture: "En el paleocristiano posconstantiniano se consagra la basílica cristiana longitudinal de tres o cinco naves separadas por columnas con cubierta de madera, precedida de atrio con fuente y nártex (para catecúmenos), transepto y ábside semicircular en la cabecera orientada al este (San Pedro del Vaticano primitivo, Santa María la Mayor, Santa Sabina), junto a edificios centralizados de planta circular u octogonal para baptisterios, mausoleos (Santa Constanza) y martyria. En la Primera Edad de Oro bizantina, Antemio de Tralles e Isidoro de Mileto culminan el espacio centralizado cupulado en Santa Sofía de Constantinopla (532–537), elevando una cúpula de más de 31 metros sobre cuatro gigantescas pechinas, dos medias cúpulas y cuarenta ventanas basales que parecen suspenderla en el aire; en Occidente, San Vital de Rávena perfecciona la planta octogonal con deambulatorio y galería superior (tribuna) y capiteles tronco-piramidales con cimacio.",
    sculpture: "La escultura exenta monumental decae drásticamente por recelo hacia la idolatría pagana. En el paleocristiano florecen los sarcófagos de mármol en relieve continuo o de columnas con escenas bíblicas de salvación (Sarcófago de Junio Basso, 359) y pequeñas imágenes del Buen Pastor. En Bizancio se cultivan sobre todo los relieves planos en piedra (canceles, ambones, capiteles labrados a trépano con efectos de claroscuro) y las artes suntuarias en marfil o eboraria (Cátedra de Maximiano, dípticos consulares) y esmaltes.",
    painting: "En las catacumbas paleocristianas predomina una pintura mural al fresco rápida y simbólica (crismón, pez o ichthys, crátera, pavo real, Buen Pastor, escenas del Antiguo Testamento como Jonás o Daniel). En Bizancio el mosaico parietal de teselas de pasta vítrea y pan de oro se convierte en el arte supremo (San Vital y San Apolinar de Rávena, Santa Sofía): figuras alargadas, frontales, hieráticas y sin peso, pies en «V», isocefalia, mirada fija, ausencia de sombra y fondos dorados atemporales que representan la luz increada de Dios (cortejos de Justiniano y Teodora). Tras la crisis iconoclasta (siglos VIII–IX), el icono sobre tabla consolida su canon devocional.",
    evolution: "1. Arte paleocristiano (siglos III–V): fase clandestina en catacumbas y fase monumental basilical desde 313. 2. Primera Edad de Oro bizantina (siglo VI): reinado de Justiniano I, Santa Sofía y esplendor de Rávena. 3. Querella iconoclasta (726–843): destrucción de imágenes figurativas y posterior restauración del culto a los iconos. 4. Segunda y Tercera Edad de Oro (siglos IX–XV): iglesias de cruz griega inscrita con cinco cúpulas (San Marcos de Venecia, Hosios Loukas) y renovación expresiva bajo los Paleólogos.",
    focuses: "Roma, Constantinopla (Estambul), Rávena, Tesalónica y Venecia. Arquitectos: Antemio de Tralles e Isidoro de Mileto; promotores: Constantino y Justiniano I.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "prerromanico",
    name: "Arte prerrománico",
    chronology: "Siglos V – X",
    pauTopic: "Focos altomedievales peninsulares y europeos previos al año mil",
    linkedTopicIds: [],
    context: "Tras la desintegración del Imperio romano de Occidente (476), Europa atraviesa siglos de ruralización, inestabilidad y fragmentación en reinos germánicos. Entre los siglos V y X surgen focos regionales diferenciados —visigodo, asturiano, mozárabe y repoblación en la península ibérica; carolingio y otoniano en Centroeuropa— que preservan de forma selectiva las técnicas tardorromanas y bizantinas al servicio de las nuevas monarquías cristianas y los monasterios, sentando las bases constructivas del futuro arte románico.",
    keys: [
      "Diversidad regional y carácter áulico o monástico ligado a las cortes germánicas y a la resistencia cristiana peninsular.",
      "Experimentación precoz con el abovedamiento en piedra, los arcos peraltados, los arcos de herradura y los contrafuertes exteriores.",
      "Reducción de la escala monumental respecto a Roma, priorizando espacios compartimentados y de fuerte carga litúrgica.",
      "Escultura plana a bisel integrada en frisos y capiteles, acompañada de extraordinaria orfebrería votiva.",
      "Fusión de tradiciones romana, bizantina, germánica e islámica en la miniatura iluminada (especialmente los Beatos mozárabes)."
    ],
    architecture: "En la península ibérica destacan tres grandes horizontes: 1) Arquitectura visigoda (siglo VII): sillares escuadrados a hueso, plantas basilicales o de cruz griega compartimentadas (San Juan de Baños, San Pedro de la Nave, Quintanilla de las Viñas), bóvedas de cañón o arista y el arco de herradura visigodo (prolongado un tercio del radio bajo la línea de imposta, sin alfiz). 2) Arte asturiano o ramirense (siglo IX): desarrollado en torno a Oviedo bajo Alfonso II y Ramiro I, anticipa soluciones románicas decisivas como la bóveda de cañón con arcos fajones, contrafuertes exteriores estriados, arcos peraltados, columnas sogueadas, ventanas ajimezadas con celosías y edificios áulicos de dos pisos como Santa María del Naranco y San Miguel de Lillo. 3) Arte mozárabe o de repoblación (siglo X): construido por cristianos llegados de al-Ándalus, incorpora el arco de herradura califal (cerrado 1/2 del radio) con alfiz, bóvedas gallonadas y modillones de rollos (San Miguel de Escalada, San Baudelio de Berlanga). En Europa destaca el renacimiento carolingio (Capilla Palatina de Aquisgrán, inspirada en San Vital de Rávena).",
    sculpture: "Desaparece la escultura exenta. En época visigoda sobresalen los relieves planos a dos planos tallados a bisel en capiteles historiados (Daniel en el foso de los leones y Sacrificio de Isaac en San Pedro de la Nave) y frisos de roleos vegetales. En el arte asturiano se emplean medallones circulares, sogueados y relieves estilizados de inspiración oriental en impostas y jambas. En artes menores destaca la orfebrería germánica de oro y pedrería en cabujón (coronas votivas del Tesoro de Guarrazar).",
    painting: "En el arte asturiano se conservan notables ciclos de pintura mural al fresco de tradición romana ilusionista y anicónica (arquitecturas fingidas y cruces en San Julián de los Prados, Oviedo). La gran aportación pictórica hispana es la miniatura mozárabe de los siglos X–XI, especialmente los códices de los Comentarios al Apocalipsis de Beato de Liébana (Beato de Tábara, Beato de Girona, con la iluminadora Ende): fondos en bandas cromáticas puras, ausencia de perspectiva, dramatismo visionario y libertad cromática sin parangón.",
    evolution: "1. Arte visigodo (siglos VI–VII): consolidación del reino de Toledo y arquitectura rural en sillería. 2. Renacimiento carolingio (finales siglo VIII–IX): recuperación imperial de Carlomagno en Aquisgrán. 3. Arte asturiano (siglo IX): apogeo ramirense en el monte Naranco. 4. Arte mozárabe y otoniano (siglo X): hibridación andalusí en los reinos cristianos del norte y antesala directa del Románico.",
    focuses: "Toledo, Zamora, Palencia, Oviedo (monte Naranco), León, Soria y Aquisgrán. Promotores destacados: Recesvinto, Alfonso II, Ramiro I de Asturias y Carlomagno; iluminadores: Magio y Ende.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "islamico-mudejar",
    name: "Arte islámico y mudéjar",
    chronology: "Siglos VIII – XV (al-Ándalus)",
    pauTopic: "Tema complementario PAU: el arte islámico en España",
    linkedTopicIds: ["comp_islamico"],
    context: "Entre 711 y 1492, al-Ándalus desarrolla uno de los focos artísticos más brillantes del mundo islámico y un puente cultural esencial entre Oriente y Occidente, atravesando las etapas emiral y califal de Córdoba, los reinos de taifas (con especial relevancia en la Región de Murcia bajo Ibn Mardanis, el Rey Lobo, en el siglo XII), los imperios almorávide y almohade y el Reino Nazarí de Granada. Regido por el monoteísmo estricto del Corán, el arte sagrado practica el aniconismo (ausencia de imágenes figurativas para evitar la idolatría) y asume la fugacidad de lo terrenal frente a la eternidad de Alá («No hay más vencedor que Alá»). Tras la Reconquista, alarifes musulmanes prolongan este lenguaje en tierra cristiana mediante el arte mudéjar.",
    keys: [
      "Aniconismo en el ámbito sagrado: sustitución de la figuración por epigrafía (cúfica y nasjí), ataurique vegetal y lacería geométrica.",
      "Contraste entre exteriores sobrios, cerrados y defensivos e interiores deslumbrantes tapizados con horror vacui.",
      "Uso de materiales económicos y ligeros (ladrillo, tapial, yeso, madera y cerámica vidriada) ennoblecidos por la luz y el ornamento.",
      "Protagonismo estructural y decorativo del arco (herradura califal con alfiz, polilobulado, mixtilíneo, túmido y doble arquería bícroma).",
      "Integración de arquitectura, agua (albercas, fuentes, acequias) y jardines como metáfora sensorial del Paraíso coránico."
    ],
    architecture: "Dos grandes tipologías vertebran el arte andalusí: la mezquita (sahn o patio con pila de abluciones, alminar, haram o sala hipóstila de naves, muro de la quibla, mihrab, macsura y mimbar) y el palacio fortificado articulado en torno a patios porticados. En el periodo califal, la Mezquita de Córdoba (786–987) resuelve la altura mediante doble arquería superpuesta (arcos de herradura inferiores y medio punto superiores con dovelas bícromas) y alcanza su cima en la ampliación de Al-Hakam II con arcos polilobulados entrecruzados, bóvedas califales de nervios que no se cruzan en el centro y mosaicos bizantinos en el mihrab, junto a la ciudad palatina de Medina Azahara. En las taifas deslumbra la exuberancia de yeserías de la Aljafería de Zaragoza y los palacios mardanisíes murcianos (Santa Clara y Castillejo de Monteagudo); bajo los almohades se impone la pureza geométrica en ladrillo con paños de sebka (Giralda y Torre del Oro de Sevilla); y en el periodo nazarí culmina la Alhambra de Granada (Patio de los Arrayanes, Palacio de los Leones con 124 columnas de capitel nazarí y cúpulas de mocárabes de Dos Hermanas y Abencerrajes).",
    sculpture: "Inexistente en mezquitas y ámbitos religiosos por el precepto anicónico, la talla se vuelca en el relieve plano decorativo (paneles de ataurique en mármol o yeso, celosías, capiteles de avispero y de pencas) y en artes suntuarias en marfil (botes califales de Zamora y al-Muguira) y bronce. En ámbitos civiles palatinos aparecen excepciones figurativas de enorme interés, como los doce leones hidráulicos de la Fuente de los Leones de la Alhambra.",
    painting: "Documentada exclusivamente en entornos palatinos privados y áulicos. Sobresale en el repertorio oficial PAU de la Región de Murcia el fragmento pictórico al temple sobre estuco de La flautista de Santa Clara la Real (Murcia, siglo XII, época de Ibn Mardanis), extraordinario testimonio de la pintura figurativa cortesana andalusí de raigambre fatimí y mesopotámica, junto a las pinturas sobre cuero de las bóvedas de la Sala de los Reyes de la Alhambra (siglo XIV).",
    evolution: "1. Emirato y Califato de Córdoba (siglos VIII–X): Mezquita de Córdoba y Medina Azahara. 2. Reinos de Taifas y periodo mardanisí (siglos XI–XII): Aljafería de Zaragoza y foco palatino de Murcia (Santa Clara y Monteagudo). 3. Almorávides y Almohades (siglos XII–XIII): sobriedad constructiva y sebka en ladrillo (Giralda de Sevilla). 4. Reino Nazarí de Granada (siglos XIII–XV): refinamiento espacial, agua y mocárabes en la Alhambra y el Generalife. 5. Arte mudéjar (siglos XII–XVI): pervivencia hispánica en ladrillo, artesonados y yeserías (Toledo, Teruel, Sevilla, Aragón).",
    focuses: "Córdoba, Medina Azahara, Murcia (palacio de Santa Clara y Monteagudo), Zaragoza, Sevilla, Granada y focos mudéjares de Toledo y Teruel. Promotores: Abd al-Rahman I, Abd al-Rahman III, Al-Hakam II, Ibn Mardanis y Muhammad V.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "romanico",
    name: "Arte románico",
    chronology: "Siglos XI – XII",
    pauTopic: "Tema PAU 3: la arquitectura románica (el monasterio y la iglesia) · Tema complementario: artes figurativas románicas",
    linkedTopicIds: ["tema3", "comp_romanico_fig"],
    context: "Primer estilo artístico internacional y unitario de la Europa cristiana occidental tras la fragmentación altomedieval. Su expansión coincide con la consolidación del feudalismo (estamentos de nobles, clero y campesinos), el crecimiento demográfico y agrícola posterior al año mil, la Reforma Gregoriana que unificó la liturgia romana y el protagonismo de la Orden Benedictina desde la abadía de Cluny. Las grandes rutas de peregrinación —especialmente el Camino de Santiago, junto a Roma y Jerusalén— difundieron el estilo mediante cuadrillas itinerantes de canteros y maestros de obras. El templo se concibe como Fortaleza de Dios (Civitas Dei) y Jerusalén Celeste orientada hacia el Este (Sol Salutis), mientras la plástica funciona como Biblia de los pobres (Biblia pauperum) con finalidad didáctica y moralizante.",
    keys: [
      "Arquitectura pétrea de sillería regular (opus quadratum) concebida para sustituir las cubiertas de madera por bóvedas integrales de piedra.",
      "Predominio absoluto del muro macizo sobre el vano (estrechas saeteras abocinadas), creando la penumbra mística románica.",
      "Sistema estático de arco de medio punto, bóveda de cañón con arcos fajones, bóvedas de arista en laterales, pilares compuestos y contrafuertes exteriores.",
      "Dos tipologías capitales: la iglesia de peregrinación (cruz latina, girola con absidiolos y tribuna) y el monasterio organizado en torno al claustro.",
      "Artes figurativas antinaturalistas regidas por la ley del marco, el horror vacui, la perspectiva jerárquica, el hieratismo y el simbolismo cromático."
    ],
    architecture: "La cobertura integral en piedra generó grandes empujes laterales que exigieron muros muy gruesos, pilares cruciformes con semicolumnas adosadas (para recoger arcos fajones y formeros), contrafuertes exteriores adosados al paramento y cimborrios sobre trompas o pechinas en el crucero. En el primer románico lombardo (Cataluña) destacan muros de sillarejo con arquillos ciegos, bandas lombardas y torres exentas (San Clemente de Tahüll, San Vicente de Cardona). El Románico Pleno codifica la iglesia de peregrinación (Santiago de Compostela, Conques, Toulouse, Tours, Limoges): planta de cruz latina de tres o cinco naves, amplio transepto, girola o deambulatorio con capillas radiales para venerar reliquias sin interrumpir el culto y tribuna sobre las naves laterales para contrarrestar empujes y acoger peregrinos. El monasterio benedictino (regla ora et labora) articula en torno al claustro porticado la iglesia abacial (norte), la sala capitular (este), el refectorio y cocina (sur) y el scriptorium y dependencias auxiliares.",
    sculpture: "Subordinada estrictamente a la arquitectura (ley de adaptación al marco definida por Henri Focillon) en portadas abocinadas (tímpanos, arquivoltas, jambas y parteluz) y capiteles historiados de claustros. Predominan el antinaturalismo, el volumen geometrizado, los pliegues paralelos, la perspectiva jerárquica, el hieratismo frontal y el horror vacui. Sus grandes programas iconográficos son la Teofanía o Cristo en Majestad (Maiestas Domini / Pantocrátor en mandorla rodeado del Tetramorfos), el Juicio Final con la psicostasis de San Miguel (Conques), la Virgen como Sedes Sapientiae en talla de madera y el bestiario moralizante de los claustros (Santo Domingo de Silos). Al final del siglo XII, el Pórtico de la Gloria del Maestro Mateo (1188) inicia el tránsito hacia el naturalismo gótico.",
    painting: "Pintura mural al fresco (con acabados al temple) en cuencas absidiales y bóvedas, junto a frontales de altar sobre tabla y miniatura. Se caracteriza por el grueso dibujo de contorno negro, el rechazo de la profundidad tridimensional, los fondos en bandas horizontales de color plano, los tonos saturados de valor simbólico (azul celeste, rojo sacrificio, blanco pureza) y la expresividad penetrante de ojos almendrados. Sus cumbres hispanas son el Ábside de San Clemente de Tahüll (Maestro de Tahüll, 1123, MNAC) y el ciclo narrativo y Calendario Agrícola del Panteón de los Reyes de San Isidoro de León (c. 1160).",
    evolution: "1. Primer Románico o lombardo (primera mitad siglo XI): austeridad ornamental, sillarejo y bandas lombardas (Cataluña y norte de Italia). 2. Románico Pleno (finales siglo XI – mediados siglo XII): expansión internacional de Cluny y el Camino de Santiago (Jaca, Frómista, San Isidoro de León, Santiago de Compostela, Silos, Tahüll). 3. Tardorrománico y transición cisterciense (segunda mitad siglo XII): depuración austera del Císter, humanización escultórica (Pórtico de la Gloria) y aparición de los primeros arcos apuntados.",
    focuses: "Borgoña (Cluny), Languedoc (Toulouse, Moissac, Conques), Lombardía, Camino de Santiago (Jaca, Frómista, León, Silos, Santiago de Compostela) y Pirineo catalán (valle de Boí). Maestros: Maestro de Tahüll y Maestro Mateo.",
    schemaId: "plantas-historicas"
  },
  {
    id: "gotico",
    name: "Arte gótico",
    chronology: "Siglos XII – XV",
    pauTopic: "Tema PAU 4: la catedral gótica",
    linkedTopicIds: ["tema4"],
    context: "Nacido a mediados del siglo XII en la Île-de-France (en torno a París) y difundido por toda Europa hasta principios del siglo XVI, el Gótico refleja una transformación radical de la sociedad bajomedieval: el renacimiento urbano de los burgos, el auge del comercio y de la burguesía organizada en gremios, el fortalecimiento de las monarquías feudales y el nacimiento de las primeras Universidades. En el plano intelectual, la filosofía escolástica (Santo Tomás de Aquino) armoniza fe y razón —convirtiendo la catedral en una Summa de piedra lógica y transparente— y la teología de la luz impulsada por el abad Suger en Saint-Denis identifica a Dios con la Luz (Lux est Deus), transformando el espacio sagrado en una experiencia mística ascensional (claritas).",
    keys: [
      "Revolución estructural basada en la disociación entre esqueleto pétreo sustentante y muro de cerramiento desmaterializado.",
      "Arco apuntado u ojival y bóveda de crucería (nervios diagonales independientes + plementería ligera) que concentran las cargas en puntos aislados.",
      "Sistema aéreo de contrarresto exterior mediante arbotantes y contrafuertes coronados por pináculos y gárgolas.",
      "Alzado interior tripartito (arcadas sobre pilares fasciculados, triforio calado y gran claristorio con vidrieras y rosetones).",
      "Progresiva humanización naturalista en escultura y pintura, culminando en el óleo y el realismo microscópico de los primitivos flamencos."
    ],
    architecture: "El arco apuntado dirige los empujes más verticalmente que el de medio punto, permitiendo alcanzar alturas vertiginosas (42 metros en Amiens) y cubrir tramos irregulares. La bóveda de crucería (cuatripartita, sexpartita, de terceletes o estrellada) descarga su peso sobre pilares fasciculados o baquetonados y al exterior mediante arbotantes que trasladan los empujes laterales hasta contrafuertes exentos estabilizados por el peso vertical de los pináculos. Liberado de su función portante, el muro desaparece sustituido por grandes ventanales con tracería geométrica y vidrieras polícromas. En planta de cruz latina se acorta el transepto, se monumentaliza la cabecera poligonal con girola simple o doble y capillas radiales, y la fachada occidental en «H» integra triple portada abocinada con gabletes, galería de reyes, rosetón y dos torres con agujas. Destacan el Gótico Clásico francés (Chartres, Reims, Amiens, Sainte-Chapelle), el Gótico Castellano (Burgos, Toledo y León, cumbre lumínica con 1.800 m² de vidrieras), el Gótico Mediterráneo horizontal y de planta de salón (Santa María del Mar, Palma de Mallorca, Lonja de Valencia) y el Gótico Flamígero e Isabelino (Juan Guas, Sevilla).",
    sculpture: "Se libera progresivamente de la ley del marco hacia el bulto redondo y adopta un naturalismo idealizado, elegante y humanizado: las figuras dialogan entre sí (Anunciación y Visitación de Reims), adquieren volumen, pliegues amplios y naturales, sonrisas amables y rostros individualizados. Las portadas reemplazan el Dios juez terrible románico por el Cristo maestro y redentor (Beau Dieu de Amiens, Puerta del Sarmental de Burgos) y una Virgen maternal afectuosa con el Niño. Florecen además los retablos monumentales, las sillerías de coro y la escultura funeraria yacente y orante (Claus Sluter, Gil de Siloé).",
    painting: "Superada la pintura mural por la desaparición del muro, triunfan la vidriera, la miniatura y la pintura sobre tabla en cuatro fases: 1) Gótico lineal o francogótico (siglo XIII): dibujo caligráfico, colores planos y fondos dorados; 2) Italogótico (Trecento, siglo XIV): revolución espacial, volumen escultórico y expresión dramática en Giotto (Capilla Scrovegni de Padua) frente al lirismo lineal de la escuela de Siena (Duccio, Simone Martini); 3) Gótico Internacional (h. 1400): elegancia cortesana y curvas sinuosas; 4) Primitivos flamencos (siglo XV): perfeccionamiento de la técnica del óleo en veladuras traslúcidas, dominio de la luz, el paisaje detallado, la perspectiva empírica y el retrato burgués con Jan van Eyck (Matrimonio Arnolfini, Políptico de Gante), Rogier van der Weyden (El Descendimiento) y El Bosco.",
    evolution: "1. Protogótico (segunda mitad siglo XII): Saint-Denis, Sens, Laon, Notre-Dame de París. 2. Gótico Clásico (siglo XIII): Chartres, Reims, Amiens; Burgos, Toledo y León en Castilla. 3. Gótico Radiante y Mediterráneo (finales XIII–XIV): Sainte-Chapelle, Santa María del Mar y Trecento italiano (Giotto). 4. Gótico Tardío, Flamígero e Isabelino (siglo XV): bóvedas estrelladas, primitivos flamencos y esplendor civil de lonjas y ayuntamientos.",
    focuses: "Île-de-France (Saint-Denis, Chartres, Reims, Amiens, París), Castilla (Burgos, León, Toledo), Corona de Aragón (Barcelona, Valencia, Palma), Toscana/Padua y Flandes (Brujas, Gante, Bruselas). Maestros: abad Suger, Robert de Luzarches, maestro Enrique, Juan de Colonia, Giotto, Jan van Eyck y Rogier van der Weyden.",
    schemaId: "plantas-historicas"
  },
  {
    id: "quattrocento",
    name: "Renacimiento: Quattrocento (siglo XV)",
    chronology: "Siglo XV (c. 1401–1500)",
    pauTopic: "Nacimiento del Renacimiento italiano, humanismo y perspectiva lineal",
    linkedTopicIds: ["tema5"],
    context: "El Renacimiento nace en la Florencia republicana y mercantil de comienzos del siglo XV, impulsado por una rica burguesía banquera (con los Médici —Cosme el Viejo y Lorenzo el Magnífico— como grandes mecenas) y los gremios ciudadanos (Arte della Lana, Arte di Calimala). El Humanismo recupera los textos, las ruinas y los valores de la Antigüedad grecorromana situando al ser humano racional en el centro del universo (antropocentrismo) sin romper con el cristianismo (neoplatonismo de Marsilio Ficino). Paralelamente, el artista se emancipa de la condición artesanal medieval mediante la teoría matemática y científica, firmando sus obras y reivindicando las artes plásticas como artes liberales.",
    keys: [
      "Recuperación consciente y racional del lenguaje clásico (órdenes, arco de medio punto, frontón, bóveda de cañón y cúpula).",
      "Invención y codificación científica de la perspectiva lineal cónica (Brunelleschi y Alberti) con punto de fuga único.",
      "Resurgimiento del desnudo humano de bulto redondo, el retrato individual, la estatua ecuestre y la temática mitológica.",
      "Búsqueda de la claridad geométrica, la simetría modular, la proporción áurea y la escala humana frente a la verticalidad gótica.",
      "Emancipación intelectual del artista respaldada por tratados teóricos (De pictura, De re aedificatoria de Alberti)."
    ],
    architecture: "Se abandona el sistema ojival por la armonía proporcional, el módulo geométrico, la cubierta plana artesonada o abovedada con casetones y la articulación de muros mediante piedra serena gris y revoco blanco. Filippo Brunelleschi inaugura la arquitectura moderna al resolver la cúpula autoportante de doble cascarón con aparejo en espina de pez de Santa María de las Flores (1420–1436) y fijar la nueva espacialidad modulada en San Lorenzo, Santo Spirito, el Hospital de los Inocentes y la Capilla Pazzi. Leon Battista Alberti aporta el fundamento teórico (De re aedificatoria) y crea tipologías clave: la fachada-templo clásica (Santa María Novella, San Andrés de Mantua) y el palacio urbano con superposición de órdenes de pilastras y almohadillado decreciente (Palacio Rucellai, junto al Palacio Medici-Riccardi de Michelozzo).",
    sculpture: "Renace la autonomía de la escultura respecto al marco arquitectónico. El concurso de 1401 para las segundas puertas del Baptisterio de Florencia (ganado por Lorenzo Ghiberti frente a Brunelleschi) marca el arranque del Quattrocento; Ghiberti culminará el relieve pictórico en perspectiva en la Puerta del Paraíso. Donatello domina todos los registros técnicos y expresivos: el primer desnudo exento moderno en bronce con contraposto praxiteliano (David, c. 1440), la primera gran estatua ecuestre monumental desde Roma (Condottiero Gattamelata en Padua), el relieve ultraaplanado de ilusión atmosférica (stiacciato en San Jorge y el dragón y El festín de Herodes) y el crudo realismo expresivo final (María Magdalena penitente). Sobresalen también Luca della Robbia (terracota vidriada) y Andrea del Verrocchio.",
    painting: "Revolución espacial mediante la perspectiva lineal y la representación verosímil del volumen humano. Masaccio traslada a la pintura los hallazgos de Brunelleschi y Donatello en la Trinidad de Santa María Novella y los frescos de la Capilla Brancacci (El tributo de la moneda, Expulsión del Paraíso), modelando cuerpos macizos mediante claroscuro coherente. Conviven distintas líneas: la luz mística y el lirismo de Fra Angelico; el rigor geométrico, la serenidad monumental y la luz diáfana de Piero della Francesca (La Flagelación, Dítpico de Urbino); el dominio radical del escorzo y la arqueología clásica en Andrea Mantegna (Lamentación sobre Cristo muerto); y la síntesis de línea sinuosa, gracia melancólica y alegoría mitológica neoplatónica en Sandro Botticelli (El nacimiento de Venus, La Primavera).",
    evolution: "1. Generación fundacional (1401–1450): conquista de la perspectiva, el módulo clásico y el volumen escultórico (Brunelleschi, Donatello, Masaccio, Ghiberti). 2. Segunda mitad del siglo XV (1450–1500): codificación tratadística, expansión a cortes italianas (Urbino, Mantua, Milán, Venecia) y refinamiento lineal neoplatónico bajo Lorenzo de Médici (Alberti, Piero della Francesca, Mantegna, Botticelli, Bellini).",
    focuses: "Florencia (foco matriz), Urbino, Mantua, Padua, Milán y Venecia. Autores: Filippo Brunelleschi, Leon Battista Alberti, Michelozzo, Lorenzo Ghiberti, Donatello, Verrocchio, Masaccio, Fra Angelico, Paolo Uccello, Piero della Francesca, Andrea Mantegna y Sandro Botticelli.",
    schemaId: "composicion-luz"
  },
  {
    id: "cinquecento",
    name: "Renacimiento: Cinquecento y Manierismo (siglo XVI)",
    chronology: "Siglo XVI (1500–1600)",
    pauTopic: "Tema PAU 5: Miguel Ángel, Rafael y Leonardo (mecenazgo y pintura)",
    linkedTopicIds: ["tema5"],
    context: "En el siglo XVI el centro artístico se desplaza de Florencia a la Roma papal, donde pontífices mecenas como Julio II (1503–1513), León X (1513–1521), Clemente VII y Paulo III utilizan el arte clásico como instrumento estratégico para proyectar el doble poder espiritual y temporal del papado, asimilando la gloria imperial de la Antigüedad a la Roma cristiana (instalación del Laocoonte en el Vaticano). Junto a Roma brillan la Venecia mercantil y las cortes europeas (Ludovico Sforza en Milán, Francisco I en Francia y Felipe II en España). Tras el equilibrio canónico del Alto Renacimiento (h. 1500–1520), la crisis de la Reforma luterana (1517), el Saqueo de Roma (1527) y la Contrarreforma quiebran el optimismo humanista dando paso al Manierismo.",
    keys: [
      "Apogeo del Alto Renacimiento (1500–1520): síntesis monumental de armonía clásica, idealismo sereno y dominio técnico absoluto.",
      "Papel determinante del mecenazgo papal, principesco y cortesano como propaganda política y cultural.",
      "Trilogía pictórica esencial: sfumato y perspectiva aérea (Leonardo), armonía sintética (Rafael) y volumen escultórico y terribilità (Miguel Ángel).",
      "Escuela veneciana basada en el color, la pincelada suelta, la luz atmosférica y la sensualidad frente al disegno florentino-romano.",
      "Crisis manierista (desde 1520–1530): ruptura de la simetría clásica, cánones alargados, colores ácidos, escorzos tensos y subjetividad."
    ],
    architecture: "En el Alto Renacimiento, Donato Bramante alcanza la pureza monumental y la planta centralizada de cruz griega en el Templete de San Pietro in Montorio (1502) y el proyecto inicial de la nueva Basílica de San Pedro (1506). Miguel Ángel introduce tensiones anticlásicas, muros plásticos y el orden gigante en la Biblioteca Laurenciana, la Plaza del Capitolio y la monumental cúpula de San Pedro (culminada por Giacomo della Porta). En el Véneto, Andrea Palladio codifica el clasicismo tratadístico en villas campestres simétricas (Villa Rotonda) e iglesias venecianas; en Roma, Giacomo Vignola crea en Il Gesù la planta contrarreformista de nave única con capillas laterales y cúpula en el crucero. En España el Renacimiento evoluciona del Plateresco (Universidad de Salamanca) al Purismo (Palacio de Carlos V de Pedro Machuca) y al austero estilo Herreriano (Monasterio de El Escorial de Juan de Herrera).",
    sculpture: "Dominada por la figura titánica de Miguel Ángel Buonarroti (1475–1564), influido por el neoplatonismo (la forma pugna por liberarse de la cárcel del mármol) y la estatuaria helenística: serenidad clásica juvenil en la Piedad del Vaticano (1499), orgullo cívico republicano y concentración heroica en el David (1501–1504), fuerza contenida y terribilità en el Moisés (sepulcro de Julio II), tensión manierista en los Esclavos y las Tumbas Mediceas y desmaterialización espiritual en sus Piedades tardías (Rondanini). En el Manierismo destacan el refinamiento áulico de Benvenuto Cellini (Perseo) y la composición helicoidal serpentinata de Giambologna (El rapto de las sabinas); en España, el expresionismo tallado en madera de Alonso Berruguete y Juan de Juni.",
    painting: "1) Leonardo da Vinci (1452–1519) une arte y ciencia creando la composición piramidal, el sfumato y la perspectiva aérea (Virgen de las rocas, La última cena, La Gioconda). 2) Rafael Sanzio (1483–1520) encarna la gracia y síntesis armónica del clasicismo en sus madonne florentinas y los frescos de las Estancias Vaticanas (La escuela de Atenas, La disputa del Sacramento, La liberación de San Pedro) y retratos psicológicos. 3) Miguel Ángel traslada el volumen escultórico, la anatomía hercúlea y el color vivo al fresco de la bóveda de la Capilla Sixtina (1508–1512) y quiebra el equilibrio clásico en el dramático torbellino manierista de El Juicio Final (1536–1541). 4) La escuela veneciana (Giorgione, Tiziano, Veronés y Tintoretto) privilegia el color, la luz y la materia pictórica. 5) En el Manierismo y retrato cortesano europeo sobresalen Parmigianino, Bronzino, Sofonisba Anguissola (retratos de la corte de Felipe II como Isabel de Valois) y la visión espiritualista e intensa de El Greco en Toledo (El entierro del conde de Orgaz).",
    evolution: "1. Alto Renacimiento o Clasicismo Pleno (1500–1520): Roma de Julio II y León X; apogeo de Bramante, Leonardo, Rafael y primer Miguel Ángel. 2. Manierismo (h. 1520–1600): fractura de la norma clásica tras la Reforma y el Saqueo de Roma; Juicio Final de Miguel Ángel, Palladio, Tintoretto, Sofonisba Anguissola y El Greco.",
    focuses: "Roma, Florencia, Milán, Venecia, Vicenza, Madrid (El Escorial) y Toledo. Autores: Bramante, Leonardo da Vinci, Miguel Ángel Buonarroti, Rafael Sanzio, Palladio, Vignola, Tiziano, Tintoretto, Sofonisba Anguissola, Juan de Herrera y El Greco.",
    schemaId: "composicion-luz"
  },
  {
    id: "barroco",
    name: "Barroco (italiano, flamenco, holandés y español)",
    chronology: "Siglo XVII – primera mitad del siglo XVIII",
    pauTopic: "Tema PAU 6: el espacio arquitectónico y el urbanismo en el Barroco",
    linkedTopicIds: ["tema6"],
    context: "El Barroco surge en la Roma de hacia 1600 como instrumento de persuasión emocional y propaganda al servicio de tres grandes poderes: la Iglesia católica de la Contrarreforma (Concilio de Trento), las monarquías absolutas (Luis XIV en Francia, los Austrias en España) y, en contraste, la burguesía mercantil calvinista de las Provincias Unidas (Holanda). Frente a la serenidad racional renacentista, busca conmover, sorprender e implicar activamente al espectador mediante la teatralidad, el movimiento y la fusión de todas las artes (bel composto). En la Región de Murcia vive un siglo XVIII esplendoroso gracias al auge económico y al mecenazgo catedralicio y cofrade (Jaime Bort y Francisco Salzillo).",
    keys: [
      "Concepción del edificio y de la ciudad como un theatrum sacrum escenográfico que integra arquitectura, escultura, pintura y luz.",
      "Uso anticlásico y dinámico del lenguaje clásico: plantas elípticas y mixtilíneas, muros cóncavo-convexos, orden gigante, columnas salomónicas y frontones partidos.",
      "Urbanismo barroco planificado con ejes perspectivos rectilíneos, plazas escenográficas (Roma, Versalles, Plaza Mayor española) y monumentos focales.",
      "Escultura teatral del instante fugaz (Bernini) e imaginería española procesional en madera policromada (encarnación y estofado).",
      "Diversidad pictórica: tenebrismo (Caravaggio, Gentileschi), clasicismo (Carracci), dinamismo flamenco (Rubens), intimismo holandés (Rembrandt, Vermeer) y Siglo de Oro español (Velázquez)."
    ],
    architecture: "En Roma, el plan urbanístico de Sixto V y Domenico Fontana (grandes avenidas rectas jalonadas por obeliscos) prepara la gran rivalidad del siglo XVII: Gian Lorenzo Bernini encarna la vía clasicista y escenográfica (Baldaquino de San Pedro con columnas salomónicas, Plaza y columnata elíptica de San Pedro del Vaticano simbolizando los brazos abiertos de la Iglesia, San Andrés del Quirinal), frente a la audacia geométrica, anticlásica y ondulante de Francesco Borromini en ladrillo y estuco (San Carlo alle Quattro Fontane con planta elíptica-mixtilínea, cúpula de casetones decrecientes y fachada cóncavo-convexa, y Sant'Ivo alla Sapienza). En Francia triunfa el clasicismo cortesano del Palacio de Versalles (Le Vau, Hardouin-Mansart y jardines de Le Nôtre). En España destaca la Plaza Mayor cerrada (Madrid, Salamanca), el tránsito del barroco austero postherreriano al exuberante barroco castizo y churrigueresco (los Churriguera, Pedro de Ribera, Casas Novoa en el Obradoiro) y la obra cumbre del Barroco murciano: el Imafronte de la Catedral de Murcia (Jaime Bort, desde 1736), gigantesco retablo pétreo en exedra cóncava con lectura teológica y escenografía urbana.",
    sculpture: "Busca el movimiento desatado, las composiciones abiertas en diagonal y aspa, la captación del clímax emocional y la ruptura de límites con el espacio del espectador. Gian Lorenzo Bernini es su genio absoluto en mármol y bronce (David, Apolo y Dafne, Éxtasis de Santa Teresa en la Capilla Cornaro, Fuente de los Cuatro Ríos en Piazza Navona). En España prima la imaginería religiosa en madera policromada (técnicas de encarnación y estofado) destinada a retablos y pasos procesionales de Semana Santa para suscitar compasión y fervor: escuela castellana dramática (Gregorio Fernández), escuela andaluza serena (Juan Martínez Montañés, Alonso Cano, Pedro de Mena) y, en el siglo XVIII murciano, Francisco Salzillo, cumbre de la delicadeza anatómica y escenografía pasional (La oración en el huerto, 1754).",
    painting: "Nace en la Roma de 1600 con dos polos opuestos: el naturalismo tenebrista de Caravaggio (La vocación de San Mateo: luz diagonal dramática, tipos populares, verosimilitud cruda), seguido por Artemisia Gentileschi (Autorretrato como alegoría de la pintura, Judith decapitando a Holofernes), frente al clasicismo idealista y luminoso de Annibale Carracci (Galería Farnesio: El triunfo de Baco y Ariadna). En Flandes, Pedro Pablo Rubens exalta el dinamismo diagonal, el color suntuoso y la vitalidad carnal (Las tres Gracias, El Descendimiento). En Holanda, la pintura de pequeño formato para la burguesía cultiva el retrato colectivo, el paisaje, el bodegón y la escena de interior con Rembrandt (claroscuro psicológico dorado en La ronda de noche) y Johannes Vermeer (luz serena e intimista). En el Siglo de Oro español sobresalen José de Ribera, Francisco de Zurbarán, Bartolomé Esteban Murillo y la cima universal de Diego Velázquez, maestro del retrato cortesano, la perspectiva aérea, la pincelada abreviada y la reflexión intelectual sobre la pintura (La rendición de Breda, Las hilanderas, Las Meninas).",
    evolution: "1. Barroco temprano (h. 1600–1630): ruptura con el Manierismo en Roma (Caravaggio, Carracci, Maderno) y tenebrismo inicial en España. 2. Pleno Barroco (1630–1680): apogeo romano de Bernini y Borromini, madurez de Velázquez, Rembrandt, Rubens y Versalles. 3. Barroco tardío y Rococó (1680–1760): exuberancia ornamental hispana, Barroco murciano (Jaime Bort, Salzillo) y refinamiento galante cortesano en Francia (Watteau, Boucher, Fragonard).",
    focuses: "Roma, París/Versalles, Amberes, Ámsterdam, Delft, Madrid, Sevilla, Valladolid, Santiago de Compostela y Murcia. Autores: Bernini, Borromini, Caravaggio, Annibale Carracci, Artemisia Gentileschi, Rubens, Rembrandt, Vermeer, Ribera, Zurbarán, Murillo, Velázquez, Gregorio Fernández, Jaime Bort y Francisco Salzillo.",
    schemaId: "composicion-luz"
  },
  {
    id: "neoclasicismo-goya",
    name: "Neoclasicismo y Francisco de Goya",
    chronology: "Segunda mitad del siglo XVIII – 1828",
    pauTopic: "Ilustración, academicismo neoclásico y revolución pictórica de Goya",
    linkedTopicIds: ["tema7"],
    context: "Impulsado por la Ilustración, la Enciclopedia, el redescubrimiento arqueológico de Herculano (1738) y Pompeya (1748), la teoría estética de Johann Joachim Winckelmann («noble sencillez y serena grandeza») y el ascenso político de la burguesía en la Revolución francesa (1789) y el Imperio napoleónico, el Neoclasicismo rechaza la frivolidad cortesana del Rococó para reivindicar la razón, la virtud cívica y el retorno estricto a los modelos grecorromanos a través de las Academias de Bellas Artes. En España, en plena crisis del Antiguo Régimen y la Guerra de la Independencia (1808–1814), Francisco de Goya (1746–1828) desborda las normas académicas para fundar la modernidad pictórica contemporánea.",
    keys: [
      "Reacción ilustrada, racional y moral contra los excesos decorativos del Barroco tardío y el Rococó.",
      "Primacía de la línea nítida, el dibujo académico, la simetría y los temas de ejemplaridad cívica y heroica clásica.",
      "Arquitectura civil utilitaria y conmemorativa de volúmenes geométricos puros (museos, bibliotecas, puertas y templos cívicos).",
      "Escultura en mármol blanco pulido sin policromía basada en el idealismo sereno antiguo (Canova, Thorvaldsen).",
      "Ruptura moderna de Francisco de Goya: crítica ilustrada, verdad psicológica, denuncia de la guerra y libertad expresiva."
    ],
    architecture: "Recupera los órdenes clásicos, las columnas exentas, los pórticos con frontón triangular y la nitidez geométrica al servicio de edificios públicos de utilidad social e institucional: museos, observatorios, bolsas, parlamentos y arcos triunfales. Destacan en Francia el Panteón de París (Soufflot), la iglesia de la Madeleine y el Arco del Triunfo; en Alemania la Puerta de Brandeburgo (Langhans); en Estados Unidos el Capitolio y los edificios palladianos de Jefferson; y en España la obra racionalista y sobria de Juan de Villanueva en Madrid (Museo del Prado, Observatorio Astronómico, Jardín Botánico) junto a Ventura Rodríguez y Francesco Sabatini.",
    sculpture: "Rechaza la teatralidad y la policromía barroca para exaltar la pureza fría del mármol blanco pulido, la suavidad de los contornos y el equilibrio idealizado de temas mitológicos y monumentos funerarios. Antonio Canova alcanza un virtuosismo técnico insuperable (Eros y Psique, Paulina Borghese como Venus vencedora, Monumento funerario de María Cristina de Austria), acompañado por el rigor arqueológico del danés Bertel Thorvaldsen.",
    painting: "En el Neoclasicismo francés triunfan el dibujo firme, la composición en friso paralelo al plano, la luz fría y clara y el mensaje moral revolucionario de Jacques-Louis David (El juramento de los Horacios, La muerte de Marat, La coronación de Napoleón), continuado por la elegancia lineal de Jean-Auguste-Dominique Ingres (La gran odalisca, El baño turco). Frente al rigor normativo, Francisco de Goya recorre una trayectoria irrepetible: cartones rococós para tapices llenos de luz y gracejo (El quitasol); crisis vital por la sordera (1792) y denuncia satírica al aguafuerte y aguatinta en Los Caprichos (1799); lucidez psicológica implacable en el retrato regio (La familia de Carlos IV, 1800) y las Majas; crónica desgarrada de la irracionalidad bélica en Los desastres de la guerra y El tres de mayo de 1808 (1814), donde el pueblo anónimo sustituye al héroe clásico; y el abismo subjetivo y preexpresionista de las Pinturas negras en la Quinta del Sordo (Saturno devorando a un hijo, El perro semihundido), culminando en su exilio en Burdeos (La lechera de Burdeos).",
    evolution: "1. Ilustración y Neoclasicismo temprano (1750–1789): hallazgos de Pompeya, Winckelmann, Villanueva y primer David; etapa luminosa de Goya. 2. Revolución francesa, Imperio y Guerra de la Independencia (1789–1815): David imperial, Canova y ciclo crítico y bélico de Goya (Familia de Carlos IV, 3 de mayo, Desastres). 3. Epílogo visionario (1819–1828): Pinturas negras y exilio de Goya en Burdeos como puente hacia el Romanticismo y el Expresionismo.",
    focuses: "París, Roma, Berlín, Madrid y Burdeos. Autores: Jacques-Louis David, Jean-Auguste-Dominique Ingres, Antonio Canova, Bertel Thorvaldsen, Jacques-Germain Soufflot, Juan de Villanueva y Francisco de Goya.",
    schemaId: "composicion-luz"
  },
  {
    id: "romanticismo-realismo",
    name: "Romanticismo y Realismo",
    chronology: "Siglo XIX (c. 1815–1870)",
    pauTopic: "Tema PAU 7: siglo XIX (Romanticismo, Realismo e Impresionismo)",
    linkedTopicIds: ["tema7"],
    context: "Tras la caída de Napoleón (1815), Europa vive el pulso entre la Restauración absolutista y las oleadas revolucionarias liberales, nacionales y obreras (1820, 1830, 1848), en paralelo a la expansión acelerada de la Revolución Industrial, el crecimiento urbano y el surgimiento del proletariado. El artista conquista su independencia frente al mecenazgo estamental tradicional y se enfrenta al gusto conservador de las Academias y del Salón de París. El Romanticismo (primera mitad del siglo) exalta la libertad creadora, el genio individual, el sentimiento, la historia nacional y lo sublime natural; tras 1848, el Realismo rechaza toda idealización o evasión sentimental para comprometerse con la observación veraz y crítica de la sociedad contemporánea.",
    keys: [
      "Romanticismo: primacía del color y la pincelada enérgica sobre el dibujo, composiciones diagonales dinámicas y reivindicación del sentimiento y lo sublime.",
      "Elevación del paisaje a género autónomo, ya sea como espejo espiritual del alma (Friedrich) o como fuerza atmosférica (Constable, Turner).",
      "Realismo (desde 1848): rechazo del escapismo romántico y el academicismo; dignificación de campesinos, obreros y vida cotidiana en grandes formatos.",
      "Aparición de la fotografía (1839) y la Escuela de Barbizón (pintura directa del natural) como catalizadores de una nueva mirada objetiva.",
      "Dualidad arquitectónica del siglo XIX: historicismos y eclecticismo académico frente a la revolucionaria arquitectura de los ingenieros (hierro y vidrio)."
    ],
    architecture: "El siglo XIX divide la construcción entre arquitectos e ingenieros. Los arquitectos recurren a los historicismos (neogótico como el Parlamento de Londres de Barry y Pugin, neorrománico, neomudéjar) y al eclecticismo monumental de las grandes capitales burguesas (Ópera de París de Charles Garnier, ensanches urbanos de Haussmann en París y Cerdà en Barcelona). Simultáneamente, los ingenieros transforman el espacio moderno con hierro colado, acero y cristal para estaciones ferroviarias, puentes, mercados y Exposiciones Universales: el Crystal Palace de Joseph Paxton (Londres, 1851), la Galería de Máquinas y la Torre Eiffel de Gustave Eiffel (París, 1889, 300 metros de estructura metálica vista).",
    sculpture: "Supera la contención neoclásica con el ímpetu patriótico y el movimiento agitado del relieve romántico de François Rude (La Marsellesa en el Arco del Triunfo de París, 1836) y el dinamismo vital de Jean-Baptiste Carpeaux. En el ámbito realista, Honoré Daumier modela pequeñas esculturas satíricas en barro y bronce (Ratapoil) de aguda crítica política.",
    painting: "En el Romanticismo destacan tres grandes polos: en Francia, la polémica entre el dibujo de Ingres y el color de Théodore Géricault (La balsa de la Medusa, 1819, tragedia contemporánea en composición piramidal tensa) y Eugène Delacroix (Las matanzas de Quíos, La libertad guiando al pueblo, 1830, color vibrante y pincelada apasionada); en Alemania, el paisaje metafísico, contemplativo e infinito de Caspar David Friedrich (El caminante sobre el mar de nubes, 1818, figura de espaldas o Rückenfigur ante lo sublime); en Inglaterra, la observación atmosférica natural de John Constable (El carro de heno) y la disolución lumínica casi abstracta de J. M. W. Turner (Lluvia, vapor y velocidad). En el Realismo, tras la pintura al aire libre de Camille Corot y la Escuela de Barbizón, Gustave Courbet formula una pintura «que no miente» (El entierro de Ornans, El taller del pintor, 1855, alegoría real de la sociedad y del papel del artista); Jean-François Millet dignifica la fatiga campesina (El Ángelus, Las espigadoras); Honoré Daumier denuncia la injusticia urbana y obrera (El vagón de tercera clase); y en España sobresalen Ramón Martí Alsina y el paisajista Carlos de Haes.",
    evolution: "1. Romanticismo pleno (1815–1848): Géricault, Delacroix, Friedrich, Constable y Turner; auge de los historicismos arquitectónicos. 2. Realismo social y paisajismo de Barbizón (1848–1870): Courbet, Millet, Daumier y Corot; arranque de la arquitectura del hierro y vidrio (Crystal Palace, 1851; culminación en la Torre Eiffel, 1889).",
    focuses: "París, Barbizón, Dresde, Londres y Madrid. Autores: Caspar David Friedrich, Théodore Géricault, Eugène Delacroix, John Constable, J. M. W. Turner, Gustave Courbet, Jean-François Millet, Honoré Daumier, Joseph Paxton y Gustave Eiffel.",
    schemaId: "composicion-luz"
  },
  {
    id: "impresionismo-postimpresionismo",
    name: "Impresionismo y Postimpresionismo",
    chronology: "c. 1874 – 1905",
    pauTopic: "Tema PAU 7: siglo XIX (Impresionismo y crisis de fin de siglo)",
    linkedTopicIds: ["tema7"],
    context: "El París moderno reformado por el barón Haussmann —bulevares, cafés, ferrocarriles, ocio burgués y balnearios— es el laboratorio de la fractura más profunda de la pintura desde el Renacimiento. La expansión de la fotografía (que libera al pintor de la copia documental), los tubos metálicos de pintura industrial, la ley de contrastes simultáneos de Michel-Eugène Chevreul y la llegada de la estampa japonesa (ukiyo-e) permiten abandonar el taller. Rechazados por el Salón oficial, los impresionistas inauguran su primera muestra independiente en 1874 en el estudio del fotógrafo Nadar. Desde 1886, los postimpresionistas superan la fugacidad puramente retiniana para recuperar solidez estructural, emoción subjetiva y valor simbólico.",
    keys: [
      "Pintura al aire libre (plein air) centrada en captar la fugacidad cambiante de la luz natural y la atmósfera.",
      "Desaparición del dibujo de contorno y del claroscuro tradicional; exclusión del negro y uso de sombras coloreadas con tonos complementarios.",
      "Pincelada suelta, breve y yuxtapuesta de colores puros para lograr la mezcla óptica directamente en la retina del espectador.",
      "Influencia decisiva de los encuadres instantáneos de la fotografía y de la planitud cromática y perspectivas oblicuas del ukiyo-e japonés.",
      "Superación postimpresionista en tres vías que abren el siglo XX: geometría estructural (Cézanne), expresividad emocional (Van Gogh y Munch) y simbolismo plano (Gauguin)."
    ],
    architecture: "En el cambio de siglo coexisten dos respuestas a la ciudad industrial: por un lado, el Modernismo (Art Nouveau en Bélgica y Francia con Victor Horta y Hector Guimard, Secesión vienesa, y cumbre orgánica y estructural en Cataluña con Antoni Gaudí en la Casa Batlló, Casa Milà y Sagrada Familia); por otro, la Escuela de Chicago en Estados Unidos (William Le Baron Jenney, Louis Sullivan: «la forma sigue a la función»), que crea los primeros rascacielos modernos mediante estructura metálica, ascensor y grandes ventanales apaisados.",
    sculpture: "Auguste Rodin (1840–1917) revoluciona la escultura moderna rompiendo el acabado pulido académico: deja superficies rugosas, inacabadas (non finito de raíz miguelangelesca) y fragmentarias para que la luz vibre sobre el bronce y el mármol como en un cuadro impresionista (El pensador, Los burgueses de Calais, Las puertas del Infierno, El beso), junto al luminismo evanescente en cera y bronce de Medardo Rosso y la fuerza expresiva de Camille Claudel.",
    painting: "Tras el impulso precursor de Édouard Manet (Almuerzo sobre la hierba, 1863; Olympia; El bar del Folies-Bergère), el Impresionismo cristaliza con Claude Monet —el más fiel al estudio lumínico en Impresión, sol naciente (1872) y sus series de la Estación de Saint-Lazare, la Catedral de Ruan y los Nenúfares—, Pierre-Auguste Renoir (Baile en el Moulin de la Galette), Edgar Degas (movimiento, interiores y encuadres fotográficos en bailarinas y cafés), Camille Pissarro, Alfred Sisley y el papel esencial de Berthe Morisot y Mary Cassatt (intimidad moderna, maternidades y encuadres japoneses en Niños jugando con gato). Tras el rigor científico del puntillismo de Georges Seurat (Tarde de domingo en la isla de la Grande Jatte), el Postimpresionismo inaugura las vanguardias: Paul Cézanne construye el volumen mediante planos cromáticos modulados (Bodegón: manzanas y naranjas, Montaña Sainte-Victoire), abriendo paso al cubismo; Vincent van Gogh (La noche estrellada, 1889) y Edvard Munch (El grito, 1893) vuelcan la angustia interior en trazos vibrantes y colores antinaturales hacia el expresionismo; y Paul Gauguin (Tahití) y Toulouse-Lautrec impulsan el color plano simbólico y el cartel moderno.",
    evolution: "1. Precursores y Salón de los Rechazados (1863–1873): Manet y encuentros en el Café Guerbois. 2. Exposiciones impresionistas (1874–1886): plenitud del plein air y la luz fugaz (Monet, Renoir, Degas, Pissarro, Morisot, Cassatt). 3. Neoimpresionismo y Postimpresionismo (1886–1905): puntillismo (Seurat), síntesis geométrica (Cézanne), expresividad subjetiva (Van Gogh, Munch) y simbolismo (Gauguin); Modernismo y Escuela de Chicago.",
    focuses: "París, Argenteuil, Giverny, Aix-en-Provence, Arlés, Oslo, Barcelona y Chicago. Autores: Manet, Monet, Renoir, Degas, Pissarro, Berthe Morisot, Mary Cassatt, Seurat, Cézanne, Van Gogh, Gauguin, Munch, Rodin, Antoni Gaudí y Louis Sullivan.",
    schemaId: "composicion-luz"
  },
  {
    id: "vanguardias-moderna",
    name: "Vanguardias históricas, arquitectura moderna y arte contemporáneo",
    chronology: "Siglos XX y XXI (1905 – actualidad)",
    pauTopic: "Tema PAU 8: vanguardias artísticas (fauvismo, cubismo, surrealismo, dadaísmo y expresionismo)",
    linkedTopicIds: ["tema8"],
    context: "Las dos guerras mundiales, las revoluciones científicas (relatividad), el psicoanálisis de Sigmund Freud, la sociedad industrial de masas y la revolución digital liquidan definitivamente el paradigma mimético renacentista. Las vanguardias históricas (ismos) de la primera mitad del siglo XX cuestionan no solo cómo representar la realidad, sino qué es el arte mismo, desplazando el foco desde el virtuosismo artesanal hacia la autonomía formal, la expresión del inconsciente y la ideación conceptual. Tras 1945, el eje artístico se traslada de París a Nueva York y se expande hacia el espacio público, el cuerpo, la tecnología y la sostenibilidad ecológica.",
    keys: [
      "Ruptura definitiva con la perspectiva lineal monocular y la imitación naturalista en favor de lenguajes visuales autónomos.",
      "Cinco grandes vanguardias históricas PAU: fauvismo (emancipación del color), expresionismo (angustia interior), cubismo (simultaneidad espacial), dadaísmo (ready-made) y surrealismo (inconsciente).",
      "Arquitectura moderna polarizada entre el racionalismo funcionalista (Bauhaus, Le Corbusier, Mies van der Rohe) y el organicismo (Frank Lloyd Wright).",
      "Expansión de posguerra: expresionismo abstracto (dripping de Pollock), Pop Art (cultura de masas de Warhol) y superación del objeto tradicional.",
      "Últimas tendencias contemporáneas: Land Art (Smithson), videoarte (Bill Viola), performance (Marina Abramović) y urbanismo ecológico (High Line)."
    ],
    architecture: "El Movimiento Moderno (Racionalismo o Estilo Internacional) formula una arquitectura funcional, geométrica y desprovista de ornamento histórico gracias al hormigón armado, el acero y el vidrio: Walter Gropius en la Bauhaus de Dessau; Le Corbusier (cinco puntos de la arquitectura moderna en la Villa Savoye); y Ludwig Mies van der Rohe («menos es más»), culminando en la planta libre, la fluidez espacial y los materiales nobles del Pabellón de Alemania en Barcelona (1929). Como contrapunto humanista, Frank Lloyd Wright crea la arquitectura orgánica integrando edificio, topografía y naturaleza en la Casa de la Cascada (Fallingwater, 1935–1939). En las últimas décadas del siglo XX y el XXI destacan el deconstructivismo (Frank Gehry en el Guggenheim Bilbao) y la regeneración urbana sostenible que recicla infraestructuras obsoletas en parques públicos, como el High Line de Nueva York (Diller Scofidio + Renfro y James Corner).",
    sculpture: "Abandona el bloque cerrado, el pedestal y el canon figurativo tradicional: abstracción orgánica en Brancusi y Henry Moore; incorporación del vacío, el hierro forjado y la soldadura en Julio González, Pablo Gargallo y Eduardo Chillida; movimiento real en los móviles de Alexander Calder. De forma radical, Marcel Duchamp inaugura el arte conceptual con el ready-made (La fuente, 1917), demostrando que un objeto industrial descontextualizado se convierte en obra de arte por la elección intelectual del artista. Desde fines de los sesenta, el Land Art interviene directamente a escala monumental sobre el paisaje natural (Spiral Jetty de Robert Smithson, 1970).",
    painting: "Sucesión vertiginosa de vanguardias históricas: 1) Fauvismo (París, 1905; Matisse, Derain, Vlaminck): color puro, plano y arbitrario al servicio del goce lumínico. 2) Expresionismo (Die Brücke con Kirchner en Dresde, 1905; Der Blaue Reiter con Kandinski y Marc en Múnich, 1911; precursor Munch): deformación lineal, colores ácidos y angustia existencial. 3) Cubismo (Picasso, Braque y Juan Gris): ruptura de la perspectiva única mediante múltiples puntos de vista simultáneos, del cubismo analítico monocromo (La joven de la mandolina, 1910) al cubismo sintético con color y collage (La mesa del músico, 1914) y la denuncia política monumental del Guernica (1937). 4) Dadaísmo (Zúrich, 1916; Tzara, Arp, Duchamp): rebelión nihilista contra la guerra, el azar y el ready-made. 5) Abstracción pura (lírica de Kandinski y geométrica neoplasticista de Mondrian). 6) Surrealismo (Manifiesto de Breton, 1924): automatismo abstracto (Miró) y figuración onírica ilusionista (Dalí, Magritte y el universo identitario de Frida Kahlo en Las dos Fridas, 1939). Tras 1945 triunfan el expresionismo abstracto y action painting (Composición 1 / dripping de Jackson Pollock), el Pop Art y la serigrafía masiva (Marilyn de Andy Warhol), la performance corporal en vivo (La artista está presente de Marina Abramović, 2010) y el videoarte poético e inmersivo (The Crossing de Bill Viola, 1996).",
    evolution: "1. Primeras vanguardias (1905–1918): fauvismo, expresionismo, cubismo analítico y sintético, futurismo, abstracción y dadaísmo. 2. Entreguerras (1919–1939): surrealismo, racionalismo (Bauhaus, Mies, Le Corbusier), arquitectura orgánica (Wright), Guernica y Frida Kahlo. 3. Posguerra y segundas vanguardias (1945–1975): expresionismo abstracto (Pollock), informalismo, Pop Art (Warhol), minimalismo y Land Art (Smithson). 4. Arte y urbanismo contemporáneos (1975–actualidad): posmodernidad, videoarte (Viola), performance (Abramović) y arquitectura ecológica (High Line).",
    focuses: "París, Dresde, Múnich, Zúrich, Berlín/Dessau, Barcelona, Ciudad de México y Nueva York. Autores: Matisse, Kirchner, Kandinski, Picasso, Braque, Juan Gris, Duchamp, Dalí, Miró, Frida Kahlo, Mies van der Rohe, Le Corbusier, Frank Lloyd Wright, Pollock, Warhol, Smithson, Bill Viola y Marina Abramović.",
    schemaId: "plantas-historicas"
  }
];

export const CONCEPTUAL_SCHEMAS = [
  {
    id: "ordenes-clasicos",
    title: "Órdenes clásicos arquitectónicos: dórico, jónico y corintio",
    description: "Comparación estructural de basamento, fuste, capitel y entablamento en la arquitectura griega y romana.",
    svg: `<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema comparativo de los órdenes dórico, jónico y corintio">
      <rect width="820" height="340" fill="#F8F9FA"/>
      <!-- Dórico -->
      <g transform="translate(55,24)">
        <text x="90" y="18" text-anchor="middle" font-size="14" font-weight="600" fill="#111315">Orden dórico</text>
        <!-- Entablamento -->
        <rect x="20" y="34" width="140" height="14" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <rect x="24" y="48" width="132" height="24" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <!-- Triglifos y metopas -->
        <rect x="30" y="48" width="16" height="24" fill="#DEE2E6" stroke="#111315" stroke-width="1"/>
        <line x1="35" y1="48" x2="35" y2="72" stroke="#111315" stroke-width="0.9"/>
        <line x1="41" y1="48" x2="41" y2="72" stroke="#111315" stroke-width="0.9"/>
        <rect x="82" y="48" width="16" height="24" fill="#DEE2E6" stroke="#111315" stroke-width="1"/>
        <line x1="87" y1="48" x2="87" y2="72" stroke="#111315" stroke-width="0.9"/>
        <line x1="93" y1="48" x2="93" y2="72" stroke="#111315" stroke-width="0.9"/>
        <rect x="134" y="48" width="16" height="24" fill="#DEE2E6" stroke="#111315" stroke-width="1"/>
        <line x1="139" y1="48" x2="139" y2="72" stroke="#111315" stroke-width="0.9"/>
        <line x1="145" y1="48" x2="145" y2="72" stroke="#111315" stroke-width="0.9"/>
        <rect x="24" y="72" width="132" height="18" fill="#F1F3F5" stroke="#111315" stroke-width="1.3"/>
        <!-- Capitel: ábaco + equino -->
        <rect x="52" y="90" width="76" height="11" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <polygon points="56,101 124,101 114,116 66,116" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <!-- Fuste sin basa, arista viva -->
        <polygon points="66,116 114,116 120,256 60,256" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <line x1="76" y1="116" x2="72" y2="256" stroke="#868E96" stroke-width="0.9"/>
        <line x1="90" y1="116" x2="90" y2="256" stroke="#868E96" stroke-width="0.9"/>
        <line x1="104" y1="116" x2="108" y2="256" stroke="#868E96" stroke-width="0.9"/>
        <!-- Estilóbato y estereóbato -->
        <rect x="24" y="256" width="132" height="12" fill="#DEE2E6" stroke="#111315" stroke-width="1.2"/>
        <rect x="14" y="268" width="152" height="12" fill="#E9ECEF" stroke="#111315" stroke-width="1.2"/>
        <text x="90" y="299" text-anchor="middle" font-size="11" fill="#4B525A">Sin basa · equino y ábaco · triglifos</text>
      </g>
      <!-- Jónico -->
      <g transform="translate(315,24)">
        <text x="90" y="18" text-anchor="middle" font-size="14" font-weight="600" fill="#111315">Orden jónico</text>
        <rect x="20" y="34" width="140" height="14" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <rect x="24" y="48" width="132" height="22" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <text x="90" y="63" text-anchor="middle" font-size="10" fill="#4B525A">Friso corrido</text>
        <!-- Arquitrabe en 3 platabandas -->
        <rect x="24" y="70" width="132" height="7" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <rect x="26" y="77" width="128" height="6" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <rect x="28" y="83" width="124" height="6" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <!-- Capitel con volutas -->
        <rect x="52" y="89" width="76" height="8" fill="#FFFFFF" stroke="#111315" stroke-width="1.2"/>
        <circle cx="58" cy="106" r="12" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <circle cx="58" cy="106" r="5" fill="none" stroke="#111315" stroke-width="1.1"/>
        <circle cx="122" cy="106" r="12" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <circle cx="122" cy="106" r="5" fill="none" stroke="#111315" stroke-width="1.1"/>
        <rect x="66" y="97" width="48" height="16" fill="#FFFFFF" stroke="#111315" stroke-width="1.2"/>
        <!-- Fuste más esbelto -->
        <rect x="69" y="113" width="42" height="125" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <line x1="78" y1="113" x2="78" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <line x1="90" y1="113" x2="90" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <line x1="102" y1="113" x2="102" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <!-- Basa ática -->
        <rect x="58" y="238" width="64" height="6" rx="3" fill="#E9ECEF" stroke="#111315" stroke-width="1.1"/>
        <rect x="62" y="244" width="56" height="5" fill="#FFFFFF" stroke="#111315" stroke-width="1.1"/>
        <rect x="54" y="249" width="72" height="7" rx="3" fill="#E9ECEF" stroke="#111315" stroke-width="1.1"/>
        <rect x="24" y="256" width="132" height="12" fill="#DEE2E6" stroke="#111315" stroke-width="1.2"/>
        <rect x="14" y="268" width="152" height="12" fill="#E9ECEF" stroke="#111315" stroke-width="1.2"/>
        <text x="90" y="299" text-anchor="middle" font-size="11" fill="#4B525A">Basa ática · volutas · arquitrabe tripartito</text>
      </g>
      <!-- Corintio -->
      <g transform="translate(575,24)">
        <text x="90" y="18" text-anchor="middle" font-size="14" font-weight="600" fill="#111315">Orden corintio</text>
        <rect x="20" y="34" width="140" height="14" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <rect x="24" y="48" width="132" height="22" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <text x="90" y="63" text-anchor="middle" font-size="10" fill="#4B525A">Friso decorado</text>
        <rect x="24" y="70" width="132" height="7" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <rect x="26" y="77" width="128" height="6" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <rect x="28" y="83" width="124" height="6" fill="#F1F3F5" stroke="#111315" stroke-width="1"/>
        <!-- Capitel acanto -->
        <rect x="54" y="89" width="72" height="7" fill="#FFFFFF" stroke="#111315" stroke-width="1.2"/>
        <polygon points="58,96 122,96 112,126 68,126" fill="#E9ECEF" stroke="#111315" stroke-width="1.3"/>
        <path d="M68,126 Q75,104 82,126 M82,126 Q90,100 98,126 M98,126 Q105,104 112,126" fill="none" stroke="#1B3B5A" stroke-width="1.3"/>
        <circle cx="62" cy="100" r="4" fill="none" stroke="#111315" stroke-width="1"/>
        <circle cx="118" cy="100" r="4" fill="none" stroke="#111315" stroke-width="1"/>
        <!-- Fuste muy esbelto -->
        <rect x="71" y="126" width="38" height="112" fill="#FFFFFF" stroke="#111315" stroke-width="1.3"/>
        <line x1="80" y1="126" x2="80" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <line x1="90" y1="126" x2="90" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <line x1="100" y1="126" x2="100" y2="238" stroke="#868E96" stroke-width="0.9"/>
        <!-- Basa con plinto -->
        <rect x="58" y="238" width="64" height="6" rx="3" fill="#E9ECEF" stroke="#111315" stroke-width="1.1"/>
        <rect x="54" y="244" width="72" height="12" fill="#FFFFFF" stroke="#111315" stroke-width="1.2"/>
        <rect x="24" y="256" width="132" height="12" fill="#DEE2E6" stroke="#111315" stroke-width="1.2"/>
        <rect x="14" y="268" width="152" height="12" fill="#E9ECEF" stroke="#111315" stroke-width="1.2"/>
        <text x="90" y="299" text-anchor="middle" font-size="11" fill="#4B525A">Hojas de acanto · caulículos · plinto</text>
      </g>
    </svg>`
  },
  {
    id: "plantas-historicas",
    title: "Evolución de plantas arquitectónicas: templo griego, mezquita, románico y gótico",
    description: "Síntesis comparada de la organización espacial, los recorridos litúrgicos y el sistema de soportes desde la Antigüedad hasta la catedral gótica.",
    svg: `<svg viewBox="0 0 820 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evolución de plantas arquitectónicas históricas">
      <rect width="820" height="300" fill="#F8F9FA"/>
      <!-- 1. Templo griego -->
      <g transform="translate(22,22)">
        <text x="85" y="16" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111315">Templo períptero</text>
        <rect x="18" y="34" width="134" height="196" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/>
        <rect x="38" y="60" width="94" height="144" fill="#F1F3F5" stroke="#111315" stroke-width="1.3"/>
        <line x1="38" y1="88" x2="132" y2="88" stroke="#111315" stroke-width="1.2"/>
        <line x1="38" y1="176" x2="132" y2="176" stroke="#111315" stroke-width="1.2"/>
        <text x="85" y="77" text-anchor="middle" font-size="9.5" fill="#4B525A">Pronaos</text>
        <text x="85" y="136" text-anchor="middle" font-size="10" font-weight="600" fill="#1B3B5A">Naos / Cella</text>
        <text x="85" y="194" text-anchor="middle" font-size="9.5" fill="#4B525A">Opistodomo</text>
        <!-- Columnas peristilo -->
        <g fill="#111315">
          <circle cx="26" cy="42" r="2.5"/><circle cx="55" cy="42" r="2.5"/><circle cx="85" cy="42" r="2.5"/><circle cx="115" cy="42" r="2.5"/><circle cx="144" cy="42" r="2.5"/>
          <circle cx="26" cy="222" r="2.5"/><circle cx="55" cy="222" r="2.5"/><circle cx="85" cy="222" r="2.5"/><circle cx="115" cy="222" r="2.5"/><circle cx="144" cy="222" r="2.5"/>
          <circle cx="26" cy="86" r="2.5"/><circle cx="26" cy="132" r="2.5"/><circle cx="26" cy="178" r="2.5"/>
          <circle cx="144" cy="86" r="2.5"/><circle cx="144" cy="132" r="2.5"/><circle cx="144" cy="178" r="2.5"/>
        </g>
        <text x="85" y="252" text-anchor="middle" font-size="10.5" fill="#4B525A">Orden arquitrabado</text>
      </g>
      <!-- 2. Mezquita hipóstila -->
      <g transform="translate(220,22)">
        <text x="85" y="16" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111315">Mezquita hipóstila</text>
        <rect x="18" y="34" width="134" height="196" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/>
        <rect x="32" y="44" width="106" height="62" fill="#E9ECEF" stroke="#4B525A" stroke-width="1"/>
        <circle cx="85" cy="75" r="9" fill="#FFFFFF" stroke="#1B3B5A" stroke-width="1.2"/>
        <text x="85" y="60" text-anchor="middle" font-size="9.5" fill="#4B525A">Sahn (patio)</text>
        <line x1="18" y1="114" x2="152" y2="114" stroke="#111315" stroke-width="1.4"/>
        <text x="85" y="168" text-anchor="middle" font-size="10" font-weight="600" fill="#1B3B5A">Haram (naves)</text>
        <g fill="#4B525A">
          <circle cx="42" cy="132" r="2.2"/><circle cx="64" cy="132" r="2.2"/><circle cx="85" cy="132" r="2.2"/><circle cx="106" cy="132" r="2.2"/><circle cx="128" cy="132" r="2.2"/>
          <circle cx="42" cy="150" r="2.2"/><circle cx="64" cy="150" r="2.2"/><circle cx="85" cy="150" r="2.2"/><circle cx="106" cy="150" r="2.2"/><circle cx="128" cy="150" r="2.2"/>
          <circle cx="42" cy="192" r="2.2"/><circle cx="64" cy="192" r="2.2"/><circle cx="85" cy="192" r="2.2"/><circle cx="106" cy="192" r="2.2"/><circle cx="128" cy="192" r="2.2"/>
        </g>
        <path d="M77,230 L77,220 L93,220 L93,230" fill="#1B3B5A"/>
        <text x="85" y="216" text-anchor="middle" font-size="9" fill="#111315">Qibla y mihrab</text>
        <text x="85" y="252" text-anchor="middle" font-size="10.5" fill="#4B525A">Espacio horizontal continuo</text>
      </g>
      <!-- 3. Iglesia románica -->
      <g transform="translate(418,22)">
        <text x="85" y="16" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111315">Iglesia románica</text>
        <path d="M55,228 L55,112 L22,112 L22,74 L55,74 A30,30 0 0 1 115,74 L148,74 L148,112 L115,112 L115,228 Z" fill="#FFFFFF" stroke="#111315" stroke-width="2.4"/>
        <line x1="72" y1="112" x2="72" y2="228" stroke="#868E96" stroke-dasharray="4 3"/>
        <line x1="98" y1="112" x2="98" y2="228" stroke="#868E96" stroke-dasharray="4 3"/>
        <rect x="68" y="74" width="34" height="38" fill="#E9ECEF" stroke="#1B3B5A" stroke-width="1"/>
        <text x="85" y="96" text-anchor="middle" font-size="8.8" fill="#1B3B5A">Crucero</text>
        <text x="85" y="60" text-anchor="middle" font-size="9" fill="#4B525A">Ábside</text>
        <text x="85" y="170" text-anchor="middle" font-size="9.5" fill="#4B525A">3 naves</text>
        <text x="85" y="252" text-anchor="middle" font-size="10.5" fill="#4B525A">Muro grueso y contrafuertes</text>
      </g>
      <!-- 4. Catedral gótica -->
      <g transform="translate(616,22)">
        <text x="85" y="16" text-anchor="middle" font-size="12.5" font-weight="600" fill="#111315">Catedral gótica</text>
        <path d="M48,228 L48,124 L20,124 L20,86 L48,86 C48,44 122,44 122,86 L150,86 L150,124 L122,124 L122,228 Z" fill="#FFFFFF" stroke="#1B3B5A" stroke-width="1.4"/>
        <!-- Girola y capillas radiales -->
        <path d="M62,86 C62,58 108,58 108,86" fill="none" stroke="#868E96" stroke-width="1"/>
        <!-- Crucería en la nave central -->
        <g stroke="#ADB5BD" stroke-width="0.9">
          <line x1="68" y1="124" x2="102" y2="156"/><line x1="102" y1="124" x2="68" y2="156"/>
          <line x1="68" y1="156" x2="102" y2="188"/><line x1="102" y1="156" x2="68" y2="188"/>
          <line x1="68" y1="188" x2="102" y2="220"/><line x1="102" y1="188" x2="68" y2="220"/>
        </g>
        <!-- Contrafuertes exentos -->
        <g fill="#111315">
          <rect x="38" y="138" width="6" height="8"/><rect x="38" y="170" width="6" height="8"/><rect x="38" y="202" width="6" height="8"/>
          <rect x="126" y="138" width="6" height="8"/><rect x="126" y="170" width="6" height="8"/><rect x="126" y="202" width="6" height="8"/>
        </g>
        <text x="85" y="75" text-anchor="middle" font-size="8.8" fill="#1B3B5A">Girola</text>
        <text x="85" y="252" text-anchor="middle" font-size="10.5" fill="#4B525A">Crucería, arbotantes y luz</text>
      </g>
    </svg>`
  },
  {
    id: "sistemas-constructivos",
    title: "Sistemas constructivos: tipos de arcos y transmisión de empujes",
    description: "Diferenciación geométrica y estructural entre los cuatro arcos fundamentales del temario PAU y el contrarresto mediante arbotantes.",
    svg: `<svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esquema de tipos de arcos históricos">
      <rect width="820" height="270" fill="#F8F9FA"/>
      <!-- Arco de medio punto -->
      <g transform="translate(30,28)">
        <text x="85" y="16" text-anchor="middle" font-size="13" font-weight="600" fill="#111315">Arco de medio punto</text>
        <path d="M35,190 L35,115 A50,50 0 0 1 135,115 L135,190" fill="none" stroke="#111315" stroke-width="2.5"/>
        <line x1="25" y1="115" x2="145" y2="115" stroke="#1B3B5A" stroke-dasharray="4 3"/>
        <circle cx="85" cy="115" r="3" fill="#1B3B5A"/>
        <text x="85" y="212" text-anchor="middle" font-size="10.5" fill="#4B525A">180° · Romano y románico</text>
      </g>
      <!-- Arco de herradura -->
      <g transform="translate(230,28)">
        <text x="85" y="16" text-anchor="middle" font-size="13" font-weight="600" fill="#111315">Arco de herradura</text>
        <rect x="20" y="45" width="130" height="145" fill="none" stroke="#1B3B5A" stroke-width="1.3" stroke-dasharray="5 3"/>
        <path d="M44,190 L44,132 A46,46 0 1 1 126,132 L126,190" fill="none" stroke="#111315" stroke-width="2.5"/>
        <circle cx="85" cy="108" r="3" fill="#1B3B5A"/>
        <text x="85" y="212" text-anchor="middle" font-size="10.5" fill="#4B525A">&gt;180° + alfiz · Visigodo e islámico</text>
      </g>
      <!-- Arco peraltado -->
      <g transform="translate(430,28)">
        <text x="85" y="16" text-anchor="middle" font-size="13" font-weight="600" fill="#111315">Arco peraltado</text>
        <path d="M40,190 L40,95 A45,45 0 0 1 130,95 L130,190" fill="none" stroke="#111315" stroke-width="2.5"/>
        <line x1="28" y1="125" x2="142" y2="125" stroke="#868E96" stroke-dasharray="4 3"/>
        <line x1="36" y1="95" x2="134" y2="95" stroke="#1B3B5A" stroke-dasharray="4 3"/>
        <text x="85" y="114" text-anchor="middle" font-size="8.5" fill="#1B3B5A">Peralte recto</text>
        <text x="85" y="212" text-anchor="middle" font-size="10.5" fill="#4B525A">Flecha &gt; semiluz · Asturiano</text>
      </g>
      <!-- Arco apuntado -->
      <g transform="translate(630,28)">
        <text x="85" y="16" text-anchor="middle" font-size="13" font-weight="600" fill="#111315">Arco apuntado (ojival)</text>
        <path d="M35,190 L35,125 Q38,72 85,48 Q132,72 135,125 L135,190" fill="none" stroke="#111315" stroke-width="2.5"/>
        <line x1="85" y1="48" x2="85" y2="125" stroke="#1B3B5A" stroke-dasharray="4 3"/>
        <circle cx="85" cy="48" r="3" fill="#1B3B5A"/>
        <text x="85" y="212" text-anchor="middle" font-size="10.5" fill="#4B525A">Dos centros · Empuje vertical (Gótico)</text>
      </g>
    </svg>`
  },
  {
    id: "composicion-luz",
    title: "Composición, perspectiva y luz: del Renacimiento al Barroco",
    description: "Contraste estructural entre la geometría estable y la luz homogénea renacentista frente a la diagonal dinámica y el tenebrismo barroco.",
    svg: `<svg viewBox="0 0 820 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contraste compositivo entre Renacimiento y Barroco">
      <rect width="820" height="270" fill="#F8F9FA"/>
      <!-- Renacimiento -->
      <g transform="translate(40,22)">
        <text x="165" y="18" text-anchor="middle" font-size="13.5" font-weight="600" fill="#111315">Clasicismo renacentista (siglos XV–XVI)</text>
        <rect x="20" y="34" width="290" height="170" fill="#FFFFFF" stroke="#111315" stroke-width="1.4"/>
        <!-- Líneas de perspectiva lineal -->
        <line x1="20" y1="34" x2="165" y2="112" stroke="#CED4DA" stroke-width="1"/>
        <line x1="310" y1="34" x2="165" y2="112" stroke="#CED4DA" stroke-width="1"/>
        <line x1="20" y1="204" x2="165" y2="112" stroke="#CED4DA" stroke-width="1"/>
        <line x1="310" y1="204" x2="165" y2="112" stroke="#CED4DA" stroke-width="1"/>
        <line x1="20" y1="112" x2="310" y2="112" stroke="#ADB5BD" stroke-dasharray="4 3"/>
        <!-- Pirámide compositiva -->
        <polygon points="165,54 88,188 242,188" fill="rgba(27,59,90,0.08)" stroke="#1B3B5A" stroke-width="1.8"/>
        <circle cx="165" cy="112" r="4" fill="#1B3B5A"/>
        <text x="165" y="132" text-anchor="middle" font-size="10" fill="#1B3B5A">Punto de fuga único</text>
        <text x="165" y="226" text-anchor="middle" font-size="11" fill="#4B525A">Composición piramidal cerrada · simetría · luz homogénea</text>
      </g>
      <!-- Barroco -->
      <g transform="translate(450,22)">
        <text x="165" y="18" text-anchor="middle" font-size="13.5" font-weight="600" fill="#111315">Dinamismo y tenebrismo barroco (siglo XVII)</text>
        <rect x="20" y="34" width="290" height="170" fill="#1E2226" stroke="#111315" stroke-width="1.4"/>
        <!-- Haz de luz diagonal dirigido -->
        <polygon points="295,34 310,64 112,204 42,204" fill="rgba(255,255,255,0.22)"/>
        <line x1="295" y1="38" x2="65" y2="196" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 4"/>
        <!-- Curva serpentinata / aspas -->
        <path d="M72,186 C120,110 205,155 256,64" fill="none" stroke="#E9ECEF" stroke-width="2"/>
        <circle cx="152" cy="134" r="24" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
        <text x="236" y="55" text-anchor="middle" font-size="10" fill="#FFFFFF">Luz dirigida</text>
        <text x="165" y="226" text-anchor="middle" font-size="11" fill="#4B525A">Composición abierta diagonal · claroscuro dramático</text>
      </g>
    </svg>`
  }
];
