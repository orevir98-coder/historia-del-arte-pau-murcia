// Las 8 comparativas oficiales del examen PAU de Historia del arte (Región de Murcia)
// Bloque III (2 puntos): tabla evaluable en 5 criterios + ensayo comparativo desarrollado
// Ortotipografía estricta: sentence case y minúscula tras dos puntos salvo nombre propio

export const OFFICIAL_COMPARISONS = [
  {
    id: "comp1",
    code: "Comparativa PAU 1",
    title: "Doríforo de Policleto frente a Augusto de Prima Porta",
    leftId: "doriforo",
    rightId: "augusto_prima_porta",
    synthesis: "Muestra la continuidad formal del clasicismo griego (canon de proporciones y contraposto) y su transformación funcional en Roma desde la búsqueda ideal de belleza atlética hacia la propaganda política imperial.",
    rows: [
      [
        "Contexto y función",
        "Grecia clásica (c. 450–440 a. C.): materialización escultórica del tratado del Canon de Policleto para expresar la kalokagathia cívica y el ideal matemático pitagórico de la polis.",
        "Roma altoimperial (c. 20 a. C.): retrato oficial encargado para la villa de Livia en Prima Porta con finalidad propagandística, celebrando la Pax Augusta y el Principado."
      ],
      [
        "Tipología y composición",
        "Escultura exenta de bulto redondo en desnudez heroica; composición cerrada y equilibrada regida por el contraposto en ritmo cruzado (quiasmo) y canon de siete cabezas.",
        "Retrato imperial toracato (con coraza) que adopta literalmente la estructura del contraposto del Doríforo, pero rompe su reposo alzando el brazo derecho en gesto oratorio de mando (adlocutio)."
      ],
      [
        "Tratamiento de la luz y el color",
        "Original en bronce fundido (conocido por copias romanas en mármol), concebido para reflejos metálicos suaves que acentúan el modelado liso de los planos anatómicos sin contrastes bruscos.",
        "Copia en mármol de original en bronce conservando restos arqueológicos de rica policromía original (púrpura, azul, ocre y oro) que hacía legibles a distancia los relieves de la coraza."
      ],
      [
        "Anatomía y espacio",
        "Anatomía atlética desnuda, idealizada y perfectamente mensurable en equilibrio gravitatorio (diartrosis muscular), con rostro impersonal de absoluta contención clásica (ethos).",
        "El cuerpo clásico queda revestido por la coraza anatómica y el manto militar (paludamentum), mientras la cabeza combina juventud idealizada helenística con rasgos fisonómicos reconocibles de Octavio Augusto."
      ],
      [
        "Significado e iconografía",
        "Arquetipo impersonal de perfección física y virtud moral (joven portador de lanza o héroe Aquiles) sin referencia a un gobernante concreto.",
        "Complejo programa político-religioso: la coraza narra la devolución diplomática de las insignias partas bajo dioses cósmicos, y los pies descalzos con Cupido sobre un delfín proclaman el linaje divino de la gens Julia."
      ]
    ],
    essayParagraphs: [
      "La confrontación entre el Doríforo de Policleto (c. 450–440 a. C.) y el Augusto de Prima Porta (c. 20 a. C.) ilustra con claridad meridiana la relación de dependencia formal y divergencia ideológica que une el arte clásico griego con el arte imperial romano. Ambas esculturas comparten un mismo esqueleto compositivo —el contraposto y el principio de quiasmo— y una idéntica historia material, pues los dos originales fueron fundidos en bronce y han llegado hasta nosotros a través de célebres copias romanas en mármol que añadieron un soporte lateral junto a la pierna de apoyo.",
      "Sin embargo, el sentido que anima cada pieza pertenece a dos civilizaciones distintas. Policleto esculpió un tratado teórico en volumen destinado a demostrar que la belleza reside en la relación matemática entre las partes y el todo (symmetria): el cuerpo desnudo, sereno e impersonal del Doríforo encarna la medida humana de la democracia clásica. Cuatro siglos más tarde, el taller oficial de Augusto reutiliza deliberadamente ese prestigio clásico —sinónimo de orden, autoridad y permanencia— para construir la imagen política del nuevo Principado, sustituyendo el idealismo abstracto por un mensaje histórico concreto.",
      "Esta transformación explica las diferencias decisivas de indumentaria, gesto y rostro. Frente a la desnudez heroica griega, el emperador viste coraza militar historiada y manto de general (imperator), eleva la mano derecha en actitud de arenga (adlocutio) y funde la idealización atemporal del rostro con la individualización fisonómica heredada del retrato republicano romano. Los pies descalzos y el pequeño Cupido cabalgando un delfín junto a la pierna rematan la propaganda dinástica, vinculando a Augusto con Venus y transformando el canon atlético griego en símbolo supremo del poder imperial romano."
    ]
  },
  {
    id: "comp2",
    code: "Comparativa PAU 2",
    title: "Fachada de la Catedral de Amiens frente a la Puerta del Sarmental de Burgos",
    leftId: "catedral_amiens",
    rightId: "puerta_sarmental",
    synthesis: "Ilustra la estrecha filiación del gótico clásico castellano del siglo XIII con el foco creador francés de Picardía y la Île-de-France, compartiendo lenguaje arquitectónico y humanización escultórica.",
    rows: [
      [
        "Contexto y función",
        "Gótico clásico francés (1220–1269): fachada occidental monumental de la gran catedral urbana de Picardía, concebida como compendio teológico y orgullo cívico episcopal.",
        "Gótico clásico castellano (c. 1230–1240): portada del brazo sur del transepto de la Catedral de Burgos promovida por el obispo Mauricio y Fernando III como vía de entrada del estilo francés en Castilla."
      ],
      [
        "Tipología y composición",
        "Fachada armónica en «H» con triple portada abocinada coronada por profundos gabletes, galería de reyes, rosetón central y torres laterales; orden geométrico escolástico.",
        "Portada única abocinada de arco apuntado con parteluz, dintel corrido, tímpano ordenado en franjas nítidas y tres arquivoltas con esculturas dispuestas en sentido radial."
      ],
      [
        "Tratamiento de la luz y el color",
        "Profundo abocinamiento de las tres portadas y calado de gabletes y tracerías que producen un rico claroscuro arquitectónico en piedra caliza, originalmente realzado con policromía.",
        "Escultura tallada en piedra caliza burgalesa con fuerte contraste entre el relieve profundo del tímpano y la sombra de las arquivoltas abocinadas, creando una lectura didáctica muy clara."
      ],
      [
        "Anatomía y espacio",
        "Superación definitiva de la ley del marco románica: figuras esbeltas de volumen autónomo, pliegues amplios que insinúan el cuerpo y rostros serenos individualizados (Beau Dieu).",
        "Naturalismo humanizado importado directamente por talleres formados en Amiens y Reims: evangelistas sentados en pupitres contemporáneos con posturas variadas y apóstoles en diálogo vivo."
      ],
      [
        "Significado e iconografía",
        "Portada central dedicada al Juicio Final presidido por Cristo Redentor y Maestro en el parteluz, flanqueado por la Virgen y San Fermín en un programa de salvación urbana.",
        "Reelaboración gótica de la Maiestas Domini románica: Cristo enseñante bendiciendo y sosteniendo el Evangelio rodeado del Tetramorfos, los cuatro evangelistas escribas y el obispo Mauricio en el parteluz."
      ]
    ],
    essayParagraphs: [
      "La comparación entre la fachada occidental de la Catedral de Amiens y la Puerta del Sarmental de la Catedral de Burgos permite comprobar el carácter internacional del arte gótico del siglo XIII y la rapidez con que las soluciones francesas se asimilaron en la Corona de Castilla. Mientras Amiens (iniciada en 1220 por Robert de Luzarches) encarna la culminación del gótico clásico en su foco originario, Burgos (iniciada en 1221 bajo el impulso del obispo Mauricio y Fernando III el Santo) adopta sus modelos mediante maestros formados en las canteras de Amiens y Reims.",
      "Desde el punto de vista formal y compositivo, ambas obras sustituyen la rigidez y el horror vacui románicos por la claridad racional propia de la filosofía escolástica. En las dos portadas, los arcos apuntados abocinados disponen sus esculturas en sentido radial siguiendo la curvatura de las arquivoltas, el parteluz articula el doble acceso y el tímpano se organiza con lógica jerárquica y naturalismo sereno. Las figuras ganan autonomía volumétrica respecto al muro, los paños caen con pliegues naturales y los rostros abandonan el hieratismo para mostrar comunicación y templanza.",
      "La principal diferencia reside en la escala urbanística y en la adaptación iconográfica al contexto hispano. Amiens despliega una grandiosa fachada occidental completa en «H» con triple portada y galería real que traduce al exterior la altura vertiginosa de sus naves, mientras el Sarmental resuelve una portada única de transepto que funde un esquema iconográfico de raíz románica (el Pantocrátor con Tetramorfos) con una sensibilidad plenamente gótica, visible tanto en el Cristo Maestro sereno como en el extraordinario realismo cotidiano de los evangelistas escribiendo sobre sus pupitres."
    ]
  },
  {
    id: "comp3",
    code: "Comparativa PAU 3",
    title: "La evolución del David: Donatello, Miguel Ángel y Bernini",
    leftId: "david_donatello",
    rightId: "david_bernini",
    thirdId: "david_miguel_angel",
    synthesis: "Recorrido magistral por tres siglos de escultura europea (Quattrocento, Cinquecento y Barroco) a través del mismo tema bíblico, evidenciando el tránsito del reposo intelectual a la tensión contenida y a la acción teatral desatada.",
    rows: [
      [
        "Contexto y función",
        "Donatello (c. 1440, Quattrocento): encargo privado de Cosme de Médici para el patio del palacio familiar en Florencia, emblema humanista y cívico.",
        "Miguel Ángel (1501–1504, Cinquecento): símbolo monumental de la República florentina. / Bernini (1623–1624, Barroco): encargo del cardenal Scipione Borghese en la Roma contrarreformista."
      ],
      [
        "Tipología y composición",
        "Figura exenta de silueta cerrada, calma clásica y suave curva praxiteliana: elige el momento sosegado posterior a la victoria, con el pie sobre la cabeza de Goliat.",
        "Miguel Ángel elige el instante previo de tensión contenida en contraposto monumental; Bernini captura el segundo fugaz del lanzamiento en una audaz diagonal abierta helicoidal."
      ],
      [
        "Tratamiento de la luz y el color",
        "Bronce fundido y pulido a espejo que hace resbalar la luz con delicadeza homogénea sobre la piel juvenil, generando transiciones tonales muy suaves.",
        "Mármol de Carrara tallado con intenso contraste de claroscuro (especialmente en Bernini): los pliegues agitados, la torsión y el trépano multiplican sombras dramáticas."
      ],
      [
        "Anatomía y espacio",
        "Cuerpo adolescente estilizado e ingrávido (1,58 m) que respeta el bloque cerrado clásico y admite una contemplación serena desde su entorno inmediato.",
        "Anatomía hercúlea colosal de más de cuatro metros (Miguel Ángel) frente a un cuerpo en plena contracción muscular (Bernini) que invade dinámicamente el espacio real del espectador."
      ],
      [
        "Significado e iconografía",
        "Recuperación del primer desnudo exento a tamaño natural desde la Antigüedad: celebración del ingenio y la belleza neoplatónica venciendo a la fuerza bruta.",
        "Fortaleza moral cívica y terribilità intelectual (Miguel Ángel) frente a la energía combativa, la emoción psicológica extrema (ceño fruncido y labio mordido) y el dinamismo militante barroco (Bernini)."
      ]
    ],
    essayParagraphs: [
      "Ninguna otra secuencia iconográfica resume con mayor nitidez la transformación de la escultura moderna europea que los tres David de Donatello, Miguel Ángel y Gian Lorenzo Bernini. Partiendo de un idéntico episodio del Antiguo Testamento —el triunfo del joven pastor sobre el gigante filisteo Goliat—, cada escultor escoge un momento temporal distinto y traduce en bronce o mármol la mentalidad de su siglo: el humanismo sereno del Quattrocento, la grandeza heroica del Cinquecento y la teatralidad dinámica del Barroco.",
      "Donatello (c. 1440) representa el descanso reflexivo posterior al combate. Su David adolescente en bronce pulido recupera por vez primera desde la Antigüedad el desnudo exento de tamaño natural, apoyado en un elegante contraposto praxiteliano con el rostro ensimismado bajo un sombrero toscano y el pie descansando sobre la cabeza cercenada de Goliat. Sesenta años después, Miguel Ángel (1501–1504) eleva el tema a escala colosal en mármol de Carrara como emblema de la República florentina: en lugar de mostrar la victoria consumada, congela el instante previo al duelo, concentrando una energía explosiva en la mirada fiera (terribilità), las venas marcadas y el equilibrio tenso de un héroe clásico.",
      "Finalmente, Gian Lorenzo Bernini (1623–1624) rompe definitivamente la frontera clásica entre estatua y espectador. Su David barroco no descansa ni espera: gira bruscamente en plena acción de voltear la honda trazando una diagonal abierta y helicoidal, con los músculos contraídos, el ceño fruncido y el labio mordido por el esfuerzo físico. Mientras las esculturas renacentistas permanecen contenidas dentro de su propio espacio ideal, el David berniniano dispara su energía hacia un Goliat invisible situado justo donde se encuentra el observador, materializando la conquista barroca del movimiento, el tiempo fugaz y la participación emocional."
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
      [
        "Contexto y función",
        "Barroco español (1656): retrato palatino en el Alcázar de Madrid bajo Felipe IV concebido para el despacho privado del monarca y como alegato de la nobleza intelectual de la pintura.",
        "Transición del siglo XVIII al XIX (1800): retrato oficial de Estado encargado a Goya como Primer Pintor de Cámara en vísperas de la quiebra política de la monarquía borbónica."
      ],
      [
        "Tipología y composición",
        "Retrato colectivo de grupo dinamizado como escena cotidiana instantánea en varios planos escalonados; composición asimétrica abierta articulada por la infanta Margarita, los cuadros y el espejo.",
        "Retrato colectivo dispuesto en friso horizontal estático y compacto paralelo al plano del lienzo, articulando trece figuras en tres bloques en torno a la reina María Luisa de Parma."
      ],
      [
        "Tratamiento de la luz y el color",
        "Sucesión magistral de focos de luz natural (ventana derecha y puerta del fondo) que crea perspectiva aérea, paleta sobria de ocres, negros y platas y pincelada suelta «alla prima».",
        "Luz intensa, cruda y frontal que aplana el fondo y hace centellear con virtuosismo vibrante los dorados, sedas, bandas, joyas y condecoraciones sobre una armonía cálida."
      ],
      [
        "Anatomía y espacio",
        "Profundidad espacial extraordinaria donde circula el aire entre figuras de gestualidad natural y espontánea; el espejo del fondo y la mirada de los personajes incorporan al espectador.",
        "Espacio cerrado y comprimido contra una pared con dos grandes lienzos oscuros que niegan la fuga espacial, reforzando la sensación de inmovilidad institucional."
      ],
      [
        "Significado e iconografía",
        "Velázquez se autorretrata con paleta, pincel y la cruz de la Orden de Santiago reclamando el rango liberal de la pintura junto a unos reyes reflejados con distancia respetuosa.",
        "Goya rinde homenaje directo a Velázquez incluyéndose tras el bastidor en la penumbra izquierda, pero aplica un realismo psicológico implacable que expone la vulnerabilidad humana de la familia real."
      ]
    ],
    essayParagraphs: [
      "Custodiados hoy en el Museo Nacional del Prado, Las Meninas de Diego Velázquez (1656) y La familia de Carlos IV de Francisco de Goya (1800) mantienen uno de los diálogos más fecundos de la historia de la pintura española. Goya admiraba profundamente a Velázquez —a quien proclamó uno de sus tres únicos maestros junto a Rembrandt y la Naturaleza— y tomó deliberadamente el esquema del autorretrato del artista tras el gran bastidor en el margen izquierdo para medir su propio genio con el maestro del Siglo de Oro.",
      "Sin embargo, el contraste espacial y lumínico entre ambos lienzos revela dos épocas y dos visiones opuestas de la monarquía. Velázquez construye una prodigiosa caja atmosférica mediante perspectiva aérea y sucesión de focos luminosos: la estancia del Alcázar respira profundidad viva, los personajes se sorprenden en un instante fugaz alrededor de la infanta Margarita y los reyes aparecen discretamente reflejados en el espejo del fondo, situando al espectador en su mismo punto de vista. Goya, en cambio, elimina toda fuga espacial: comprime a los trece miembros de la dinastía borbónica en un friso frontal cerrado contra dos grandes cuadros oscuros y los baña con una luz cruda e implacable.",
      "Idéntica distancia separa la intención psicológica de los dos retratos colectivos. Mientras Velázquez combina la dignidad cortesana con la defensa intelectual del pintor como creador noble —coronado en su pecho con la cruz de Santiago—, Goya retrata en el umbral del siglo XIX la fragilidad de un Antiguo Régimen en crisis. Sin recurrir a la caricatura burda, su pincelada suelta y brillante envuelve en sedas fastuosas y medallas unos rostros de verismo desarmante, desplazando el eje del poder hacia la reina María Luisa mientras el pintor observa la escena desde la penumbra como testigo lúcido y silencioso."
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
      [
        "Contexto y función",
        "Roma (1599–1600): lienzo religioso público para la Capilla Contarelli de San Luis de los Franceses, al servicio de la espiritualidad directa y emotiva de la Contrarreforma.",
        "Roma (1597–1601): fresco cortesano privado en la bóveda de la Galería del Palacio Farnesio encargado por el cardenal Odoardo Farnesio para celebrar una boda ducal."
      ],
      [
        "Tipología y composición",
        "Escena evangélica trasladada a una taberna coetánea en composición horizontal asimétrica dividida en dos polos (Cristo y San Pedro a la derecha frente a Mateo y los recaudadores a la izquierda).",
        "Pintura mitológica al fresco dispuesta como quadro riportato (cuadro de caballete fingido en techo) en friso procesional simétrico y rítmico inspirado en sarcófagos romanos."
      ],
      [
        "Tratamiento de la luz y el color",
        "Tenebrismo radical: fondo sumido en sombra espesa rasgado por un haz intenso de luz diagonal que actúa como metáfora de la gracia divina; paleta cálida terrosa de ocres, rojos y negros.",
        "Luz clara, homogénea y diáfana sin contrastes dramáticos bruscos; cromatismo rico, saturado y luminoso heredero de Rafael y de la escuela veneciana."
      ],
      [
        "Anatomía y espacio",
        "Naturalismo extremo con modelos populares reales vestidos a la moda del siglo XVII, encerrados en un interior angosto y austero que acerca físicamente el milagro al espectador.",
        "Idealismo clasicista (Idea del bello) con desnudos hercúleos escultóricos inspirados en Miguel Ángel y la Antigüedad, desplegados ante un luminoso paisaje abierto arcádico."
      ],
      [
        "Significado e iconografía",
        "Conversión instantánea del recaudador Mateo: el brazo extendido de Cristo cita la Creación de Adán de Miguel Ángel, subrayando que la salvación irrumpe en la realidad humilde y cotidiana.",
        "Exaltación humanista y hedonista del amor triunfante (Omnia vincit amor, de Ovidio): cortejo dionisíaco de Baco y Ariadna rodeados de sátiros, ménades y amorcillos."
      ]
    ],
    essayParagraphs: [
      "Ejecutadas simultáneamente en la Roma del cambio de siglo (1597–1601), La vocación de San Mateo de Caravaggio y El triunfo de Baco y Ariadna de Annibale Carracci representan la encrucijada fundacional de la pintura barroca europea. Ambos artistas coincidían en la necesidad de liquidar el artificio intelectual y las anatomías irreales del Manierismo tardío, pero ofrecieron dos respuestas estéticas radicalmente opuestas que marcarían el devenir pictórico de todo el siglo XVII.",
      "Caravaggio opta por la ruptura naturalista y el dramatismo tenebrista en una capilla pública contrarreformista. Para acercar el Evangelio a la sensibilidad del creyente común, viste a Mateo y a sus acompañantes como soldados y recaudadores romanos de su tiempo, suprime cualquier lujo escenográfico y concentra toda la tensión psicológica en un poderoso rayo diagonal de luz que entra desde arriba a la derecha. Ese foco dirigido no solo modela los volúmenes sobre la penumbra, sino que simboliza la irrupción sobrenatural de la gracia acompañando la mano extendida de Cristo, cita deliberada del Adán de Miguel Ángel.",
      "Por el contrario, Annibale Carracci —fundador junto a sus hermanos de la Academia boloñesa de los Incamminati— formula en el Palacio Farnesio la gran vía del clasicismo barroco. Mediante el recurso del quadro riportato, encuadra una procesión mitológica ovidiana donde confluyen el dibujo armonioso de Rafael, la potencia anatómica de Miguel Ángel y el color brillante de Tiziano. Frente a la verdad cruda y tenebrista de Caravaggio (que fecundó a Gentileschi, Ribera, Zurbarán y el joven Velázquez), Carracci reivindica la belleza idealizada, la luz serena y el orden clásico que dominarían la gran decoración cortesana y las academias europeas."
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
      [
        "Contexto y función",
        "Roma (1638–1667): pequeña iglesia conventual para la orden pobre de los padres trinitarios descalzos, encajada en un solar diminuto e irregular junto al cruce de las Cuatro Fuentes.",
        "Ciudad del Vaticano (1656–1667): gran empresa urbanística papal encargada por Alejandro VII para dar marco monumental a la basílica sede de la Cristiandad."
      ],
      [
        "Tipología y composición",
        "Planta mixtilínea compleja engendrada a partir de dos triángulos equiláteros opuestos que generan un perímetro ondulado continuo de curvas cóncavas y convexas y fachada sinuosa.",
        "Yuxtaposición clara y legible de dos figuras geométricas simples: plaza trapezoidal ascendente junto a la fachada y gigantesca plaza elíptica abrazada por cuatro filas de columnas toscanas."
      ],
      [
        "Tratamiento de la luz y el color",
        "Monocromía blanca en estuco iluminada cenitalmente desde la linterna y la base de la cúpula oval, potenciando los sutiles relieves geométricos de sus casetones.",
        "Luz natural abierta al cielo romano sobre piedra travertino dorada; los cuatro corredores columnados multiplican el ritmo rítmico de luces y sombras dinámicas al caminar."
      ],
      [
        "Anatomía y espacio",
        "Espacio interior íntimo, vibrante e inestable donde el muro se comporta como materia elástica; cúpula ovalada con casetones decrecientes (cruces, hexágonos y octógonos) que fingen mayor altura.",
        "Escala urbanística colosal que organiza el movimiento de multitudes; la plaza trapezoidal divergente corrige ópticamente la desproporción horizontal de la fachada de Maderno."
      ],
      [
        "Significado e iconografía",
        "Triunfo del ingenio geométrico y de la imaginación creadora capaz de transformar materiales humildes (ladrillo y estuco) en arquitectura visionaria dedicada a la Trinidad.",
        "Teatro propagandístico de la Iglesia católica triunfante: la doble columnata elíptica coronada por 140 santos simboliza los «brazos maternos» que acogen a fieles y herejes."
      ]
    ],
    essayParagraphs: [
      "San Carlo alle Quattro Fontane de Francesco Borromini y la Plaza de San Pedro del Vaticano de Gian Lorenzo Bernini condensan la gran polaridad de la arquitectura barroca romana del siglo XVII. Aunque ambos arquitectos compartían el afán barroco por el movimiento, la sorpresa espacial y la persuasión visual contrarreformista, sus soluciones encarnan dos temperamentos y dos condiciones de encargo radicalmente opuestos.",
      "Borromini trabaja para una congregación modesta en un solar diminuto —toda la iglesia cabría dentro de uno solo de los cuatro pilares de la cúpula vaticana— y con materiales económicos como ladrillo revocado y estuco blanco. Lejos de someterse a esas limitaciones, las convierte en motor de una audacia geométrica sin precedentes: rompe el muro plano clásico trazando una planta mixtilínea ondulante, cubre el espacio con una cúpula oval de casetones en perspectiva acelerada y traslada a la calle la tensión cóncavo-convexa de su fachada, antecedente directo del Imafronte de la Catedral de Murcia.",
      "Bernini, por el contrario, actúa como arquitecto oficial del papado a escala monumental y con travertino noble, manteniendo siempre el respeto estructural hacia la gramática de los órdenes clásicos. Su genialidad reside en el urbanismo escenográfico y en la fusión de arquitectura y escultura: al articular la plaza trapezoidal con la gran elipse columnada de orden toscano, logra realzar visualmente la cúpula de Miguel Ángel, corregir la excesiva anchura de la fachada de Maderno y materializar en piedra la metáfora teológica de la Iglesia abrazando a la humanidad entera."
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
      [
        "Contexto y función",
        "Romanticismo alemán (c. 1818): reacción espiritual e idealista contra el racionalismo ilustrado y la frialdad neoclásica, exaltando el yo interior y la naturaleza trascendente.",
        "Realismo francés (1855): manifiesto pictórico tras las revoluciones de 1848 y el auge del positivismo, expuesto en el Pabellón del Realismo de Courbet frente al Salón oficial."
      ],
      [
        "Tipología y composición",
        "Paisaje vertical íntimo organizado en pirámide estable sobre el eje central ocupado por una única figura solitaria vuelta de espaldas (Rückenfigur).",
        "Gran formato monumental de pintura de historia (3,61 × 5,98 m) en composición horizontal tripartita poblada por unas treinta figuras reales en torno al pintor central."
      ],
      [
        "Tratamiento de la luz y el color",
        "Atmósfera fría, vaporosa y melancólica de azules pizarra, grises y blancos luminosos, ejecutada con pincelada pulcra, detallada y contornos nítidos en la silueta oscura central.",
        "Interior sombrío y terroso dominado por ocres, pardos y negros cálidos (heredados de Rembrandt y la pintura española), con pincelada densa, pastosa y aplicación directa con espátula."
      ],
      [
        "Anatomía y espacio",
        "Espacio natural infinito e inabarcable abierto hacia cumbres difuminadas por la niebla; el observador ocupa el lugar del caminante y se funde espiritualmente con el paisaje.",
        "Espacio cerrado de taller contemporáneo que rechaza cualquier evasión exótica o mística, situando con peso material a tipos sociales concretos de la Francia del siglo XIX."
      ],
      [
        "Significado e iconografía",
        "Encarnación del concepto romántico de lo sublime: la pequeñez finita del individuo contemplando la grandiosidad misteriosa de la creación como reflejo del alma y lo divino.",
        "«Alegoría real» de la independencia del artista moderno: a la izquierda el pueblo humilde y los marginados, a la derecha intelectuales y amigos (Baudelaire), y en el centro Courbet pintando un paisaje junto a la Verdad desnuda y un niño inocente."
      ]
    ],
    essayParagraphs: [
      "Separadas por menos de cuatro décadas, El caminante sobre el mar de nubes de Caspar David Friedrich (c. 1818) y El taller del pintor de Gustave Courbet (1855) representan las dos grandes reacciones anticlásicas del siglo XIX. Ambas obras rompen con el canon académico heredado de David e Ingres y sitúan la mirada del individuo moderno en el eje del cuadro, pero encarnan dos maneras antagónicas de entender la realidad y la misión del arte.",
      "Friedrich traduce en pintura el idealismo filosófico alemán y la estética romántica de lo sublime. Su lienzo de formato íntimo prescinde de cualquier referencia histórica o social para enfrentar al hombre solitario —visto de espaldas mediante el célebre recurso del Rückenfigur— con la inmensidad sobrecogedora de los riscos y la niebla. La naturaleza no se describe como mero escenario físico, sino como metáfora espiritual de lo infinito, de la nostalgia y de lo divino, acentuada por la luz fría y la precisión limpia de la pincelada.",
      "Tras la crisis social de 1848, la industrialización y el nacimiento de la fotografía, Gustave Courbet rechaza tanto la evasión romántica como la idealización académica («no puedo pintar un ángel porque nunca he visto ninguno»). En El taller del pintor —presentado en su propio Pabellón del Realismo tras ser rechazado por la Exposición Universal de 1855— otorga el formato colosal de la pintura de historia a su entorno vital real: el pintor aparece en el centro trabajando en un paisaje ante la Verdad desnuda y la mirada inocente de un niño, flanqueado por el pueblo anónimo a la izquierda y por los intelectuales modernos a la derecha, afirmando con pincelada densa y terrosa el compromiso objetivo y social del Realismo."
    ]
  },
  {
    id: "comp8",
    code: "Comparativa PAU 8",
    title: "La joven de la mandolina (Picasso) frente a La mesa del músico (Juan Gris)",
    leftId: "joven_mandolina",
    rightId: "mesa_musico_gris",
    synthesis: "Permite distinguir con precisión las dos grandes etapas del Cubismo: la descomposición hermética y casi monocroma del cubismo analítico (1910) frente a la recomposición cromática y el collage del cubismo sintético (1914).",
    rows: [
      [
        "Contexto y función",
        "Cubismo analítico (París, 1910): fase de máxima experimentación intelectual desarrollada por Pablo Picasso y Georges Braque tras Las señoritas de Aviñón (1907) y el legado de Cézanne.",
        "Cubismo sintético (París, 1914): etapa de madurez sistematizada por Juan Gris junto a Picasso y Braque, buscando mayor claridad estructural y apertura material al mundo real."
      ],
      [
        "Tipología y composición",
        "Retrato femenino con instrumento musical sometido a descomposición inductiva en multitud de pequeñas facetas angulosas que rozan la abstracción hermética.",
        "Bodegón musical de composición arquitectónica deductiva: grandes planos geométricos superpuestos, nítidos y ordenados que devuelven plena legibilidad al motivo."
      ],
      [
        "Tratamiento de la luz y el color",
        "Monocromía austera de ocres, grises y pardos aplicada con pincelada breve para no distraer del análisis espacial; luz fragmentada sin foco natural único.",
        "Recuperación deliberada del color vivo y contrastado (azules, ocres, negros y blancos), combinando óleo y recortes reales de papel pegado (papier collé)."
      ],
      [
        "Anatomía y espacio",
        "Abolición absoluta de la perspectiva lineal renacentista: figura y fondo se entrelazan en un espacio plano poco profundo donde coexisten vistas frontales, de perfil y cenitales.",
        "Reconstrucción sintética sobre el plano bidimensional del lienzo: la mesa se abate hacia el observador integrando texturas fingidas (madera) y fragmentos reales (partitura y diario)."
      ],
      [
        "Significado e iconografía",
        "Retrato de la modelo Fanny Tellier tocando la mandolina reducido a investigación pura sobre la forma, el tiempo perceptivo y la cuarta dimensión espacial.",
        "Naturaleza muerta cotidiana (guitarra, partitura, copa, periódico) que reafirma la autonomía del cuadro como objeto construido en sí mismo y no como ventana ilusionista."
      ]
    ],
    essayParagraphs: [
      "La joven de la mandolina de Pablo Picasso (1910) y La mesa del músico de Juan Gris (1914) constituyen el par perfecto para comprender la revolución más profunda de la pintura occidental desde el Renacimiento —el Cubismo— y diferenciar sus dos fases fundamentales: el cubismo analítico y el cubismo sintético. Ambas obras parten del principio formulado por Paul Cézanne y destruyen la perspectiva lineal de punto de vista único para representar el objeto tal como la mente lo concibe desde múltiples ángulos simultáneos sobre una superficie plana.",
      "En La joven de la mandolina, Picasso lleva el cubismo analítico al límite de la legibilidad. Siguiendo un método inductivo, toma una figura real y la fragmenta en decenas de diminutas facetas prismáticas y traslúcidas donde el torso, la mandolina y el fondo se funden en una trama continua. Para evitar que el color interfiera en esta investigación casi científica de los volúmenes, reduce la paleta a una estricta monocromía de ocres, grises y pardos sin foco lumínico convencional.",
      "Cuatro años después, Juan Gris demuestra en La mesa del músico la transformación operada por el cubismo sintético. En lugar de atomizar la realidad hasta hacerla hermética, aplica un método deductivo y arquitectónico: organiza grandes planos geométricos nítidos, recupera la riqueza del color contrastado y selecciona únicamente los rasgos esenciales que permiten reconocer de inmediato la guitarra, la copa y la partitura. La incorporación del papier collé (collage de papeles reales pegados directamente al lienzo) introduce un fragmento físico de la vida cotidiana en el cuadro, consolidando la autonomía material de la pintura moderna."
    ]
  }
];
