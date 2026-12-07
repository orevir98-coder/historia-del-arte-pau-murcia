// Recorrido cronológico y estilístico completo (14 bloques) + esquemas conceptuales interactivos en SVG
// Ortotipografía estricta: sentence case y minúscula tras dos puntos salvo nombre propio

export const PERIODS = [
  {
    id: "griego",
    name: "Arte griego (y precedente paleolítico)",
    chronology: "c. 15 000 a. C. (Altamira) · siglos VIII–I a. C. (Grecia)",
    pauTopic: "Tema PAU 1: el templo griego",
    context: "La polis griega articula una cultura antropocéntrica basada en la razón, la medida y el equilibrio cívico. Desde el periodo arcaico hasta el clasicismo de la Atenas de Pericles (siglo V a. C.) y la expansión cosmopolita del helenismo tras Alejandro Magno, el arte evoluciona desde la búsqueda del canon ideal hacia el patetismo expresivo. En el repertorio PAU de la Región de Murcia se incorpora además el techo polícromo de la Cueva de Altamira como punto de partida del arte figurativo paleolítico.",
    architecture: "Sistema arquitrabado o adintelado fundado en la proporción matemática y los tres órdenes clásicos (dórico, jónico y corintio). El templo no es lugar de congregación interna sino morada de la divinidad concebida para ser contemplada desde el exterior: planta rectangular sobre krepis y estilóbato con pronaos, naos o cella y opistodomo, perfeccionada mediante refinamientos ópticos (éntasis, curvatura del estilóbato).",
    sculpture: "Evolución desde la rigidez geométrica y frontalidad de los kuroi arcaicos hacia el dominio anatómico del periodo severo (Mirón), el canon de siete cabezas y el contraposto clásico (Policleto y Fidias), la humanización y curva praxiteliana del siglo IV a. C. (Praxíteles, Escopas y Lisipo) y el dramatismo helicoidal, el movimiento centrífugo y la expresividad trágica del helenismo (escuela de Rodas y Pérgamo).",
    painting: "Conocida a través de la cerámica de figuras negras y figuras rojas (Exequias, Eufronio) y las fuentes literarias (Polignoto, Zeuxis, Apeles), que refieren el progresivo dominio del escorzo, el modelado y la ilusión espacial.",
    focuses: "Atenas (Acrópolis), Olimpia, Delfos, Éfeso, Pérgamo y Rodas. Autores: Ictino, Calícrates, Mnesicles, Fidias, Mirón, Policleto, Praxíteles, Lisipo y Agesandro, Polidoro y Atenodoro.",
    schemaId: "ordenes-clasicos"
  },
  {
    id: "romano",
    name: "Arte romano",
    chronology: "Siglos III a. C. – V d. C.",
    pauTopic: "Tema PAU 2: arquitectura y urbanismo en Roma",
    context: "El paso de la República al Imperio consolida una civilización urbana, jurídica y propagandística que integra la herencia técnica etrusca (arco y bóveda) con la gramática ornamental griega. El arte cumple una función cívica, utilitaria y de legitimación del poder imperial en todo el Mediterráneo, con testimonios de primer orden en Hispania como el Teatro de Cartagena y el Acueducto de Segovia.",
    architecture: "Síntesis del sistema abovedado (arco de medio punto, bóveda de cañón, de arista y cúpula semiesférica) con el revestimiento adintelado (superposición de órdenes toscano, jónico y corintio). Uso revolucionario del opus caementicium (hormigón romano), ladrillo y revestimiento marmóreo. Tipologías urbanas y conmemorativas: foro, templo sobre podio, basílica, termas, teatro, anfiteatro, acueducto, arco de triunfo y columna historiada.",
    sculpture: "Dos géneros originales de máxima personalidad: el retrato realista de raíz etrusca y republicana (imagines maiorum), que bajo Augusto se idealiza al servicio de la propaganda imperial (Augusto de Prima Porta), y el relieve histórico narrativo y continuo (Ara Pacis, Columna de Trajano) que documenta campañas militares y ceremonias con precisión documental.",
    painting: "Pintura mural al fresco documentada en Pompeya y Herculano a través de los cuatro estilos pompeyanos (incrustación, arquitectónico, ornamental e ilusionista), junto al mosaico polícromo de teselas (opus tessellatum).",
    focuses: "Roma, Pompeya, Nîmes, Mérida, Segovia y Carthago Nova (Cartagena). Autores destacados: Vitruvio (tratadista) y Apolodoro de Damasco.",
    schemaId: "plantas-historicas"
  },
  {
    id: "paleocristiano-bizantino",
    name: "Arte paleocristiano y bizantino",
    chronology: "Siglos III – XV",
    pauTopic: "Bloque de transición tardoantigua y medieval",
    context: "Tras el Edicto de Milán (313) y la oficialización del cristianismo por Teodosio (380), el arte cristiano abandona la clandestinidad de las catacumbas para adoptar modelos imperiales romanos. Tras la caída de Occidente (476), el Imperio romano de Oriente desarrolla en Constantinopla el arte bizantino, expresión teocrática del cesaropapismo bajo Justiniano I (siglo VI) y matriz iconográfica del mundo ortodoxo.",
    architecture: "El arte paleocristiano adapta la basílica civil romana al culto comunitario (planta longitudinal de tres o cinco naves, atrio, nártex, transepto y ábside) junto a edificios de planta centralizada (baptisterios y martyria). La arquitectura bizantina culmina en la gran cúpula sobre pechinas de ladrillo hueco (Santa Sofía de Constantinopla) y la planta octogonal con deambulatorio (San Vital de Rávena), buscando espacios diáfanos y desmaterializados por la luz.",
    sculpture: "Retroceso de la escultura monumental exenta en favor del relieve en sarcófagos paleocristianos (temas de salvación) y la eboraria (marfiles, dípticos consulares) y orfebrería bizantina, caracterizadas por el antinaturalismo simbólico y la isocefalia.",
    painting: "El mosaico parietal de teselas vítreas y fondos dorados alcanza su cumbre en Rávena y Constantinopla: frontalidad, hieratismo, perspectiva invertida, ausencia de profundidad naturalista y codificación iconográfica del Pantocrátor, la Theotokos y el cortejo imperial (Justiniano y Teodora).",
    focuses: "Roma, Constantinopla (Estambul) y Rávena. Arquitectos: Antemio de Tralles e Isidoro de Mileto.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "prerromanico",
    name: "Arte prerrománico",
    chronology: "Siglos V – X",
    pauTopic: "Arte altomedieval europeo y peninsular",
    context: "La fragmentación política tras las invasiones germánicas da lugar a focos regionales en la Europa occidental —visigodo, asturiano, mozárabe, carolingio y otoniano— que conservan de forma selectiva técnicas constructivas tardorromanas y bizantinas en clave monástica y áulica.",
    architecture: "En la península ibérica destacan la arquitectura visigoda (sillería a hueso, arco de herradura visigodo con peralte de un tercio del radio, plantas basilicales o de cruz griega como San Pedro de la Nave), el arte asturiano (bóveda de cañón con arcos fajones, contrafuertes exteriores, arcos peraltados y estancias áulicas como Santa María del Naranco) y el arte mozárabe (arco de herradura califal, alfiz y bóvedas gallonadas).",
    sculpture: "Escultura subordinada al marco arquitectónico en relieves planos a bisel (capiteles historiados visigodos, medallones y sogueados asturianos) y orfebrería votiva de gran refinamiento (Tesoro de Guarrazar).",
    painting: "Pintura mural al fresco en templos asturianos (San Julián de los Prados) y extraordinario florecimiento de la miniatura mozárabe en los Beatos (comentarios al Apocalipsis de Beato de Liébana) con cromatismo plano y expresividad visionaria.",
    focuses: "Toledo, Zamora, Oviedo (Naranco), León y Aquisgrán. Promotores destacados: Ramiro I de Asturias y Carlomagno.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "islamico-mudejar",
    name: "Arte islámico y mudéjar",
    chronology: "Siglos VIII – XV (al-Ándalus)",
    pauTopic: "Tema PAU: el arte islámico en España",
    context: "La presencia islámica en al-Ándalus (711-1492) atraviesa las etapas emiral y califal de Córdoba, los reinos de taifas (incluido el brillante foco murciano de Ibn Mardanis en el siglo XII), los imperios norteafricanos almorávide y almohade y el Reino Nazarí de Granada. El arte mudéjar prolonga sus técnicas constructivas en ladrillo, madera y yeso dentro de los reinos cristianos.",
    architecture: "Arquitectura de fuerte carga simbólica y espacialidad horizontal o articulada en torno a patios y agua. En la Mezquita de Córdoba destaca el sistema de doble arquería superpuesta (arcos de herradura y medio punto con bicromía de piedra y ladrillo), arcos polilobulados entrecruzados y bóvedas de crucería califal; en la Alhambra nazarí, materiales pobres revestidos de alicatados, yeserías, mocárabes y epigrafía integran arquitectura y jardín.",
    sculpture: "Ausencia de estatuaria religiosa por la interdicción coránica de imágenes en ámbitos sagrados, sustituida por la decoración abstracta (ataurique vegetal, lacería geométrica y caligrafía cúfica y nasjí); en ámbitos palatinos civiles aparecen excepciones figurativas como la Fuente de los Leones.",
    painting: "Pintura figurativa documentada exclusivamente en recintos palatinos civiles, como el fragmento al temple sobre estuco de La flautista de Santa Clara la Real (Murcia, siglo XII) o las bóvedas de la Sala de los Reyes de la Alhambra, junto a la miniatura y las artes suntuarias.",
    focuses: "Córdoba, Medina Azahara, Murcia (palacio mardanisí de Santa Clara y Monteagudo), Sevilla, Zaragoza y Granada. Patrocinadores: Abd al-Rahman I, Al-Hakam II, Ibn Mardanis y Muhammad V.",
    schemaId: "sistemas-constructivos"
  },
  {
    id: "romanico",
    name: "Arte románico",
    chronology: "Siglos XI – XII",
    pauTopic: "Tema PAU 3: la arquitectura románica (el monasterio y la iglesia)",
    context: "Primer estilo internacional de la Europa cristiana medieval, consolidado en el marco del feudalismo, el auge demográfico y agrícola del año mil, la reforma monástica de Cluny y las grandes rutas de peregrinación hacia Santiago de Compostela, Roma y Jerusalén.",
    architecture: "Arquitectura en piedra de sillería o mampostería definida por la solidez mural y el predominio del macizo sobre el vano. Planta de cruz latina con una, tres o cinco naves, transepto acusado, crucero con cimborrio y cabecera con ábsides semicirculares (con girola y absidiolos en las iglesias de peregrinación). Empleo sistemático del arco de medio punto, bóveda de cañón reforzada con arcos fajones, pilares compuestos, contrafuertes exteriores y claustros monásticos.",
    sculpture: "Subordinada estrictamente al marco arquitectónico (ley de adaptación al marco en tímpanos, arquivoltas, jambas y capiteles). Función didáctica y moralizante ('Biblia en piedra'): antinaturalismo, perspectiva jerárquica, isocefalia, frontalidad y ausencia de profundidad para representar el Juicio Final y la Maiestas Domini.",
    painting: "Pintura mural al fresco (con retoques al temple) en ábsides y muros interiores, además de frontales de altar sobre tabla. Colores planos y saturados delimitados por gruesos trazos negros, geometrización anatómica y fuerte simbolismo teológico, culminando en el ábside de San Clemente de Tahüll.",
    focuses: "Borgoña (Cluny), Languedoc, Lombardía, Camino de Santiago (Jaca, Frómista, León, Santiago de Compostela) y Pirineo catalán (valle de Boí). Maestro de Tahüll y Maestro Mateo (transición al gótico).",
    schemaId: "plantas-historicas"
  },
  {
    id: "gotico",
    name: "Arte gótico",
    chronology: "Siglos XII – XV",
    pauTopic: "Tema PAU 4: la catedral gótica",
    context: "Ligado al renacimiento urbano, el desarrollo mercantil y artesanal, el fortalecimiento de las monarquías feudales, el nacimiento de las universidades y el pensamiento escolástico. Frente al recogimiento monástico rural del románico, la catedral urbana encarna el orgullo cívico y una nueva teología de la luz inspirada en el abad Suger de Saint-Denis.",
    architecture: "Revolución constructiva basada en un esqueleto dinámico que concentra los empujes en puntos concretos mediante el arco apuntado u ojival, la bóveda de crucería (cuatripartita, sexpartita, de terceletes o estrellada), el pilar fasciculado y el sistema exterior de arbotantes y contrafuertes coronados por pináculos. El muro pierde su función portante y se sustituye por amplios ventanales con vidrieras, rosetones y triforio calado, logrando verticalidad y luminosidad extremas.",
    sculpture: "Progresiva liberación del marco arquitectónico y retorno al naturalismo humanizado: las figuras ganan volumen, individualización expresiva, diálogo entre personajes y caída natural de los pliegues, apreciable en portadas como Amiens y el Sarmental de Burgos, así como en retablos y sepulcros.",
    painting: "Vidrieras monumentales, pintura sobre tabla al temple (gótico lineal, italogótico con Giotto y la escuela de Siena, estilo internacional) y culminación en el siglo XV con los primitivos flamencos (Jan van Eyck, Rogier van der Weyden), que perfeccionan la técnica del óleo, el detallismo microscópico y la observación lumínica.",
    focuses: "Île-de-France (Saint-Denis, Chartres, Reims, Amiens), Castilla (Burgos, León, Toledo), Corona de Aragón, Italia y Flandes. Arquitectos: Robert de Luzarches, maestro Enrique y Juan de Colonia.",
    schemaId: "plantas-historicas"
  },
  {
    id: "quattrocento",
    name: "Renacimiento: Quattrocento (siglo XV)",
    chronology: "Siglo XV (c. 1401–1500)",
    pauTopic: "Renacimiento temprano italiano y humanismo",
    context: "Nacido en la Florencia mercantil y republicana bajo el mecenazgo de los Médici y los gremios urbanos, el Quattrocento inaugura la Edad Moderna. El humanismo sitúa al ser humano como centro de la reflexión filosófica, recupera la Antigüedad clásica como norma racional y eleva al artista de artesano medieval a creador intelectual.",
    architecture: "Búsqueda de la armonía matemática, la simetría y la escala humana a partir de la reinterpretación de los órdenes clásicos, el arco de medio punto, la bóveda de cañón con casetones y la cúpula semiesférica. Filippo Brunelleschi resuelve la cúpula autoportante de doble cascarón de Santa María de las Flores y formula el módulo geométrico; Leon Battista Alberti teoriza la arquitectura y diseña palacios y fachadas clasicistas.",
    sculpture: "Recuperación de la escultura exenta de bulto redondo, el desnudo clásico, el retrato de busto y la estatua ecuestre en bronce. Lorenzo Ghiberti perfecciona el relieve pictórico (Puerta del Paraíso) y Donatello domina el contraposto, la expresividad psicológica y el relieve aplanado (stiacciato), culminando en su David de bronce.",
    painting: "Invención y sistematización de la perspectiva lineal cónica (punto de fuga único), modelado escultórico mediante claroscuro (Masaccio en la Capilla Brancacci), estudio de la anatomía y recuperación de la mitología clásica en clave neoplatónica (Sandro Botticelli, Piero della Francesca, Andrea Mantegna).",
    focuses: "Florencia, Urbino, Mantua y Padua. Autores: Filippo Brunelleschi, Leon Battista Alberti, Lorenzo Ghiberti, Donatello, Masaccio, Fra Angelico, Piero della Francesca y Sandro Botticelli.",
    schemaId: "composicion-luz"
  },
  {
    id: "cinquecento",
    name: "Renacimiento: Cinquecento y Manierismo (siglo XVI)",
    chronology: "Siglo XVI (1500–1600)",
    pauTopic: "Tema PAU 5: Miguel Ángel, Rafael y Leonardo (mecenazgo y pintura)",
    context: "El foco artístico se traslada a la Roma papal (Julio II, León X, Clemente VII y Paulo III) y a la Venecia mercantil, expandiéndose a las cortes europeas como la monarquía hispánica de Felipe II. Tras el equilibrio monumental del Alto Renacimiento (1500-1527), la crisis de la Reforma protestante y el Saqueo de Roma (1527) quiebran el optimismo humanista y originan el Manierismo.",
    architecture: "Monumentalidad, plantas centralizadas de cruz griega y sobriedad estructural en Donato Bramante (San Pietro in Montorio, proyecto de San Pedro), tensiones dinámicas y orden gigante en Miguel Ángel (cúpula de San Pedro, Biblioteca Laurenciana) y clasicismo tratadístico en Andrea Palladio. En España evoluciona del plateresco al purismo y al estilo herreriano (El Escorial).",
    sculpture: "Cumbre del ideal heroico clásico y posterior torsión dramática en Miguel Ángel Buonarroti (Piedad del Vaticano, David, Moisés, Tumbas Mediceas), caracterizado por el dominio anatómico, la forma serpentinata y la terribilità; elegancia estilizada en Benvenuto Cellini y Giambologna.",
    painting: "Síntesis perfecta de composición piramidal, sfumato y perspectiva aérea en Leonardo da Vinci; armonía, gracia y claridad intelectual en Rafael Sanzio; potencia escultórica y crisis manierista en Miguel Ángel (Bóveda y Juicio Final de la Sixtina); primacía del color en la escuela veneciana (Giorgione, Tiziano, Tintoretto); y brillante aportación del retrato cortesano de Sofonisba Anguissola en la corte de Felipe II.",
    focuses: "Roma, Florencia, Milán, Venecia, Madrid y Toledo (El Greco). Autores: Leonardo, Miguel Ángel, Rafael, Bramante, Tiziano, Sofonisba Anguissola, El Greco y Juan de Herrera.",
    schemaId: "composicion-luz"
  },
  {
    id: "barroco",
    name: "Barroco (italiano, flamenco, holandés y español)",
    chronology: "Siglo XVII – primera mitad del siglo XVIII",
    pauTopic: "Tema PAU 6: el espacio arquitectónico y el urbanismo en el Barroco",
    context: "Arte de la persuasión, el movimiento y la emoción al servicio tanto de la Contrarreforma católica y las monarquías absolutas (Italia, Francia, España y Flandes) como de la burguesía mercantil calvinista en las Provincias Unidas (Holanda). En la Región de Murcia alcanza una personalidad extraordinaria durante el siglo XVIII con Jaime Bort (Imafronte de la Catedral) y Francisco Salzillo.",
    architecture: "Rechazo de la serenidad estática renacentista en favor de plantas elípticas y mixtilíneas, fachadas cóncavo-convexas, columnas salomónicas, ilusionismo espacial e integración del edificio en escenografías urbanas dinámicas: el clasicismo escenográfico de Bernini (Plaza de San Pedro) frente al dinamismo geométrico de Borromini (San Carlo alle Quattro Fontane), y el apogeo del retablo pétreo en el Imafronte de la Catedral de Murcia.",
    sculpture: "Teatralidad, captación del instante fugaz, composiciones abiertas y diagonales, fusión de artes (bel composto) y realismo psicológico en Gian Lorenzo Bernini (David, Éxtasis de Santa Teresa). En España florece la imaginería procesional en madera policromada (encarnación y estofado) con Gregorio Fernández, Martínez Montañés y, en el siglo XVIII murciano, Francisco Salzillo (La oración en el huerto).",
    painting: "Polaridad inicial en Roma entre el naturalismo tenebrista de Caravaggio (luz dirigida, verosimilitud popular) y el clasicismo de Annibale Carracci; reivindicación autoral y fuerza dramática en Artemisia Gentileschi; sensualidad y color en Rubens (Flandes); intimismo, retrato colectivo y claroscuro dorado en Rembrandt y Vermeer (Holanda); y cima absoluta del Siglo de Oro español con Ribera, Zurbarán, Murillo y Diego Velázquez (Las Meninas, Las hilanderas).",
    focuses: "Roma, París/Versalles, Amberes, Ámsterdam, Madrid, Sevilla, Valladolid y Murcia. Autores: Bernini, Borromini, Caravaggio, Carracci, Artemisia Gentileschi, Rubens, Rembrandt, Velázquez, Jaime Bort y Francisco Salzillo.",
    schemaId: "composicion-luz"
  },
  {
    id: "neoclasicismo-goya",
    name: "Neoclasicismo y Francisco de Goya",
    chronology: "Segunda mitad del siglo XVIII – 1828",
    pauTopic: "Ilustración, crisis del Antiguo Régimen y genio goyesco",
    context: "La Ilustración, los descubrimientos arqueológicos de Pompeya y Herculano, las teorías de Winckelmann y la Revolución francesa impulsan el Neoclasicismo como retorno racional, moral y austero a la Antigüedad frente a los excesos rococós. En España, la figura inclasificable de Francisco de Goya (1746-1828) trasciende el academicismo para anticipar el Romanticismo, el Realismo, el Expresionismo y el Surrealismo.",
    architecture: "Pureza geométrica, simetría rigurosa, columnas clásicas, pórticos con frontón y edificios civiles de utilidad pública (museos, observatorios, bibliotecas y puertas monumentales): Juan de Villanueva en Madrid (Museo del Prado) y Soufflot en París.",
    sculpture: "Mármol blanco sin policromía, contornos puros, serenidad idealizada y virtuosismo técnico en Antonio Canova y Bertel Thorvaldsen.",
    painting: "Primacía del dibujo nítido, composición frisaica equilibrada y ejemplaridad cívica en Jacques-Louis David (El juramento de los Horacios). Frente a ello, Goya despliega una pincelada libre, penetración psicológica implacable en el retrato cortesano (La familia de Carlos IV), denuncia histórica del horror bélico (El tres de mayo de 1808), grabados críticos (Caprichos, Desastres de la guerra) y la visión sombría de las Pinturas negras.",
    focuses: "París, Roma, Madrid y Burdeos. Autores: Jacques-Louis David, Ingres, Antonio Canova, Juan de Villanueva y Francisco de Goya.",
    schemaId: "composicion-luz"
  },
  {
    id: "romanticismo-realismo",
    name: "Romanticismo y Realismo",
    chronology: "Primera y segunda mitad del siglo XIX (c. 1815–1870)",
    pauTopic: "Tema PAU 7: siglo XIX (Romanticismo, Realismo e Impresionismo)",
    context: "Las revoluciones liberales y nacionales, la consolidación de la sociedad burguesa y la industrialización fracturan el ideal ilustrado. El Romanticismo reivindica la subjetividad, lo sublime, la naturaleza indómita y el sentimiento trágico; a partir de 1848, el Realismo adopta un compromiso social y objetivo con la vida cotidiana de obreros, campesinos y clases populares.",
    architecture: "Convivencia entre el historicismo (neogótico, neomudéjar) y el eclecticismo por un lado, y el nacimiento de la arquitectura del hierro y el vidrio impulsada por los ingenieros para estaciones, mercados y exposiciones universales (Cristal Palace de Paxton, Torre Eiffel de Gustave Eiffel en 1889).",
    sculpture: "Dinamismo patriótico en François Rude (La Marsellesa) y posterior renovación expresiva hacia finales de siglo con Auguste Rodin.",
    painting: "En el Romanticismo destacan el paisaje metafísico y lo sublime en Caspar David Friedrich (El caminante sobre el mar de nubes), el color vibrante y la emoción en Delacroix y Géricault, y la atmósfera lumínica en Turner. En el Realismo, Gustave Courbet (El taller del pintor), Jean-François Millet y Honoré Daumier eliminan la idealización académica para convertir la realidad social contemporánea en protagonista de la gran pintura de formato histórico.",
    focuses: "París, Dresde, Londres y Madrid. Autores: Caspar David Friedrich, Théodore Géricault, Eugène Delacroix, J. M. W. Turner, Gustave Courbet, Jean-François Millet, Honoré Daumier y Gustave Eiffel.",
    schemaId: "composicion-luz"
  },
  {
    id: "impresionismo-postimpresionismo",
    name: "Impresionismo y Postimpresionismo",
    chronology: "c. 1874 – 1905",
    pauTopic: "Tema PAU 7: siglo XIX (Impresionismo y crisis de fin de siglo)",
    context: "La invención de la fotografía, los tubos de pintura industrial, la teoría del color de Chevreul, la estampa japonesa (ukiyo-e) y la vida moderna del París de Haussmann revolucionan la pintura. Los impresionistas abandonan el taller para pintar al aire libre (plein air) la fugacidad de la luz; los postimpresionistas superan el instante óptico para recuperar estructura, geometría, emoción y simbolismo.",
    architecture: "Desarrollo del Modernismo (Art Nouveau, Jugendstil, Secesión vienesa) con protagonismo de la línea orgánica y la integración artesanal, culminando en España con Antoni Gaudí (Casa Milà, Sagrada Familia), y nacimiento de la Escuela de Chicago (Louis Sullivan) con los primeros rascacielos de estructura metálica.",
    sculpture: "Superación del acabado liso académico en Auguste Rodin y Medardo Rosso mediante superficies vibrantes que captan la luz de modo análogo a la pincelada impresionista.",
    painting: "En el Impresionismo, Claude Monet (Impresión, sol naciente), Renoir, Degas, Pissarro, Berthe Morisot y Mary Cassatt (Niño jugando con gato) disuelven el dibujo en pinceladas sueltas, sombras coloreadas y escenas de intimidad y ocio contemporáneo. En el Postimpresionismo, Paul Cézanne (Manzanas y naranjas) reconstruye el volumen geométrico abriendo el camino al cubismo; Vincent van Gogh (La noche estrellada) y Edvard Munch (El grito) proyectan la subjetividad angustiada hacia el expresionismo; y Paul Gauguin explora el color plano simbólico.",
    focuses: "París, Argenteuil, Aix-en-Provence, Arlés, Oslo, Barcelona y Chicago. Autores: Claude Monet, Edgar Degas, Mary Cassatt, Paul Cézanne, Vincent van Gogh, Paul Gauguin, Edvard Munch, Auguste Rodin y Antoni Gaudí.",
    schemaId: "composicion-luz"
  },
  {
    id: "vanguardias-moderna",
    name: "Vanguardias históricas, arquitectura moderna y arte contemporáneo",
    chronology: "Siglos XX y XXI (1905 – actualidad)",
    pauTopic: "Tema PAU 8: vanguardias artísticas y últimas tendencias",
    context: "Las guerras mundiales, el psicoanálisis, la relatividad, la sociedad de masas y la cultura digital rompen definitivamente con la mímesis renacentista. El arte pasa de representar apariencias a cuestionar su propia naturaleza, lenguaje, soporte y relación con el espacio urbano y el espectador.",
    architecture: "El Movimiento Moderno (funcionalismo racionalista de la Bauhaus, Le Corbusier y Mies van der Rohe en el Pabellón de Barcelona) adopta la planta libre, el hormigón armado, el acero y el muro cortina; frente a él, la arquitectura orgánica de Frank Lloyd Wright (Casa de la Cascada) integra edificio y naturaleza. En el siglo XXI, el urbanismo sostenible reconvierte infraestructuras industriales en espacio público verde (High Line de Nueva York).",
    sculpture: "Ruptura del pedestal, incorporación del vacío y de materiales industriales (Julio González, Brancusi, Calder, Chillida), el objeto encontrado o ready-made de Marcel Duchamp (La fuente, 1917), y la expansión al paisaje en el Land Art (Spiral Jetty de Robert Smithson).",
    painting: "Sucesión de vanguardias históricas: fauvismo (Matisse), expresionismo (Munch, Kirchner), cubismo analítico y sintético (Picasso, Braque y Juan Gris; síntesis política en el Guernica), dadaísmo (Duchamp), abstracción (Kandinsky, Mondrian) y surrealismo (Dalí, Magritte y el universo identitario de Frida Kahlo). Tras 1945 emergen el expresionismo abstracto (Jackson Pollock), el Pop Art (Andy Warhol), la performance (Marina Abramović) y el videoarte (Bill Viola).",
    focuses: "París, Berlín/Dessau, Zúrich, Barcelona, Ciudad de México y Nueva York. Autores: Picasso, Juan Gris, Duchamp, Mies van der Rohe, Frank Lloyd Wright, Frida Kahlo, Pollock, Warhol, Smithson, Bill Viola y Marina Abramović.",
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
