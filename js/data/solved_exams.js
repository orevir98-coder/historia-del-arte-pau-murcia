// Modelos completos de exámenes PAU resueltos (Región de Murcia · 10 puntos · Bloques I–IV)
// Ortotipografía estricta: sentence case y minúscula tras dos puntos salvo nombre propio

export const SOLVED_EXAMS = [
  {
    id: "modelo-1",
    code: "Modelo de examen 1",
    title: "Convocatoria ordinaria tipo · De la Antigüedad clásica al Barroco y las vanguardias",
    subtitle: "Estructura oficial PAU Región de Murcia (90 minutos · 10 puntos totales en cuatro bloques).",
    duration: "90 minutos",
    blocks: {
      bloque1: {
        title: "Bloque I. Desarrollo de un tema a partir de una imagen (3 puntos)",
        instructions: "Elija una de las dos opciones propuestas (A o B) y desarrolle el tema atendiendo a: a) identificación y relación de conocimientos (1,50 p.), b) claridad expositiva y vocabulario técnico (1,00 p.) y c) habilidad y coherencia del desarrollo (0,50 p.).",
        options: [
          {
            label: "Opción A",
            topicTitle: "El templo griego",
            workId: "partenon",
            prompt: "A partir de la imagen propuesta (Partenón de Atenas), desarrolle el tema «El templo griego», analizando su función religiosa, partes de la planta, órdenes arquitectónicos, refinamientos ópticos y principales tipologías.",
            solution: {
              a: "Identificación y relación de conocimientos (1,50 p.): la imagen corresponde al Partenón de la Acrópolis de Atenas, proyectado por Ictino y Calícrates bajo la dirección escultórica de Fidias entre 447 y 432 a. C. en época de Pericles (pleno clasicismo griego). El templo griego nace como morada de la estatua de culto divina (agalma) —no como sala de reunión comunitaria, pues los sacrificios se celebraban en el altar exterior— y materializa el ideal humanista de cosmos, proporción matemática (symmetria) y escala humana. Construido en mármol del Pentélico con sillares regulares a hueso (aparejo isódomo) y sistema estrictamente arquitrabado o adintelado, se asienta sobre un basamento escalonado (crepidoma, cuyo peldaño superior es el estilóbato) y organiza su planta tripartita en pronaos (vestíbulo anterior), naos o cella (cámara de la Atenea Partenos) y opistodomo (tesoro posterior). Según el número y disposición de columnas, el Partenón es excepcionalmente octástilo (8 × 17 columnas) y períptero, además de anfipróstilo interior.",
              b: "Claridad expositiva y articulación de órdenes y refinamientos (1,00 p.): el templo clásico se codifica en tres órdenes: dórico (sin basa, fuste estriado en arista viva con éntasis, capitel de collarino, equino y ábaco, arquitrabe liso y friso alterno de triglifos y metopas —donde se despliegan las cuatro luchas míticas en el Partenón—), jónico (basa ática, fuste más esbelto, capitel de volutas, arquitrabe en tres platabandas y friso continuo, presente en el Erecteion y en el friso interior de las Panateneas) y corintio (capitel de hojas de acanto y caulículos, difundido en el helenismo). Destaca el empleo de refinamientos ópticos para corregir las deformaciones perceptivas de la vista humana: ligera curvatura convexa del estilóbato y del entablamento, leve inclinación hacia el interior de las columnas, mayor grosor de las angulares, acortamiento de los intercolumnios extremos y éntasis del fuste. Todo el conjunto estaba originalmente policromado en rojos, azules y dorados.",
              c: "Síntesis evolutiva y conclusión (0,50 p.): desde los pesados templos arcaicos de piedra caliza (Paestum) hasta el equilibrio áureo del siglo V a. C. (Partenón, Erecteion, Atenea Niké) y el gigantismo corintio helenístico (Olimpeion), el templo griego fijó la gramática arquitectónica clásica heredada por Roma, el Renacimiento y el Neoclasicismo."
            }
          },
          {
            label: "Opción B",
            topicTitle: "La catedral gótica",
            workId: "catedral_amiens",
            prompt: "A partir de la imagen propuesta (Catedral de Amiens), desarrolle el tema «La catedral gótica», explicando su contexto urbano, sistema constructivo, alzado interior, fachada y evolución europea e hispana.",
            solution: {
              a: "Identificación y contexto histórico-ideológico (1,50 p.): la imagen muestra la Catedral de Notre-Dame de Amiens (iniciada en 1220 por Robert de Luzarches, Thomas y Regnaud de Cormont), cumbre del Gótico Clásico francés. Frente al monasterio rural románico, la catedral gótica encarna el renacimiento urbano bajomedieval (siglos XII–XV), el empuje económico de la burguesía y los gremios, el fortalecimiento monárquico, las primeras Universidades y la síntesis entre la filosofía escolástica (orden lógico) y la teología de la luz impulsada por el abad Suger en Saint-Denis (Dios es Luz, claritas).",
              b: "Sistema estructural, planta y alzado (1,00 p.): su revolución técnica consiste en disociar el esqueleto pétreo sustentante del muro de cerramiento. El arco apuntado (ojival) verticaliza los empujes y la bóveda de crucería (nervios diagonales y plementería ligera) concentra las cargas en pilares fasciculados al interior y en un sistema aéreo exterior de arbotantes y contrafuertes coronados por pináculos. Liberado de su función portante, el muro se desmaterializa en grandes ventanales con tracería y vidrieras polícromas. La planta de cruz latina acorta el transepto y monumentaliza la cabecera poligonal con girola y capillas radiales; el alzado tripartito articula arcadas apuntadas, triforio calado y gran claristorio (42 metros en Amiens), mientras la fachada occidental en «H» integra triple portada abocinada con gabletes, galería de reyes, rosetón y torres gemelas.",
              c: "Evolución y variantes regionales (0,50 p.): del Protogótico (Saint-Denis, Notre-Dame de París) y Gótico Clásico (Chartres, Reims, Amiens) se irradia al Gótico Castellano (Burgos, Toledo y León, cumbre de las vidrieras), al Gótico Mediterráneo más horizontal y unitario (Santa María del Mar, Palma de Mallorca) y al virtuosismo decorativo del Flamígero e Isabelino en el siglo XV."
            }
          }
        ]
      },
      bloque2: {
        title: "Bloque II. Comentario de dos obras de arte (3 puntos · 1,50 puntos cada lámina)",
        instructions: "Elija y comente dos de las tres obras propuestas estructurando su respuesta en: a) identificación (0,25 p.), b) contexto histórico-artístico (0,50 p.) y c) análisis formal y estilístico (0,75 p.).",
        laminas: [
          {
            label: "Lámina 1",
            workId: "teatro_cartagena",
            solution: {
              a: "Identificación (0,25 p.): Teatro romano de Cartagena (Carthago Nova, Región de Murcia), obra de época augustea (c. 5–1 a. C.), promovida en honor de Lucio y Cayo César (nietos de Augusto). Arquitectura civil de espectáculos del Arte romano.",
              b: "Contexto histórico-artístico (0,50 p.): se inscribe en la política de romanización y propaganda imperial de Augusto (Pax Romana) tras la elevación de Carthago Nova a colonia romana (Colonia Urbs Iulia Nova Carthago), convirtiendo la ciudad portuaria en uno de los grandes focos monumentales de Hispania. Oculto durante siglos bajo el barrio medieval y la Catedral de Santa María la Vieja, fue descubierto en 1988 y restaurado por Rafael Moneo.",
              c: "Análisis formal y estilístico (0,75 p.): a diferencia del teatro griego (excavado totalmente en ladera y con orchestra circular), el teatro romano de Cartagena combina el aprovechamiento central de la colina del cerro de la Concepción con galerías abovedadas de opus caementicium (hormigón romano) en los extremos laterales. Presenta cavea semicircular dividida radialmente en sectores (cunei) y jerarquizada en tres pisos sociales (ima, media y summa cavea), orchestra semicircular reservada a magistrados y un imponente frente escénico (scaenae frons) de doble orden corintio con fustes de mármol rojo de Mula, capiteles corintios de taller itálico y tres puertas monumentales, cerrado tras la escena por un pórtico ajardinado (porticus post scaenam)."
            }
          },
          {
            label: "Lámina 2",
            workId: "imafronte_murcia",
            solution: {
              a: "Identificación (0,25 p.): Imafronte (fachada principal) de la Catedral de Santa María de Murcia, obra del arquitecto e ingeniero Jaime Bort y Meliá (1737–1754). Arquitectura barroca española del siglo XVIII (Barroco tardío o pleno).",
              b: "Contexto histórico-artístico (0,50 p.): en el siglo XVIII Murcia vive un extraordinario auge demográfico, agrícola y artístico bajo los Borbones, impulsado por el cardenal Belluga y el cabildo catedralicio. Tras arruinarse la fachada renacentista anterior por las riadas del Segura, el cabildo encargó a Jaime Bort una fachada monumental que dialogara teatralmente con la recién abierta plaza del Cardenal Belluga y el Palacio Episcopal, convirtiéndose en el gran emblema urbano de la ciudad.",
              c: "Análisis formal y estilístico (0,75 p.): concebida como gigantesca fachada-retablo pétrea abierta a la ciudad, adopta una planta ondulada cóncavo-convexa en exedra de clara filiación borrominesca romana que genera un poderoso movimiento espacial y profundos contrastes de luz y sombra bajo el sol mediterráneo. Se organiza en dos grandes cuerpos y un ático rematado en gran nicho avenerado (con la Asunción de la Virgen) y tres calles separadas por haces de columnas corintias exentas sobre altos pedestales, entablamentos muy quebrados, frontones partidos y cornisas voladas. Combina piedra caliza dorada con mármoles oscuros en la portada central (Puerta del Perdón) y despliega un denso programa escultórico en piedra blanca dedicado a la exaltación de la Virgen María y los santos patronos y obispos de la diócesis de Cartagena."
            }
          },
          {
            label: "Lámina 3",
            workId: "guernica",
            solution: {
              a: "Identificación (0,25 p.): Guernica, obra de Pablo Ruiz Picasso pintada en París entre mayo y junio de 1937. Óleo sobre lienzo de gran formato (349 × 776 cm), conservado en el Museo Nacional Centro de Arte Reina Sofía (Madrid). Vanguardias históricas: síntesis de Cubismo y Expresionismo.",
              b: "Contexto histórico-artístico (0,50 p.): encargado por el Gobierno de la Segunda República Española para el Pabellón de España de la Exposición Internacional de París de 1937 (diseñado por Josep Lluís Sert y Luis Lacasa), el lienzo responde al bombardeo aéreo de la Legión Cóndor alemana y la aviación italiana sobre la villa vasca de Guernica (26 de abril de 1937) durante la Guerra Civil española. La obra trasciende el suceso concreto para erigirse en símbolo universal contra la barbarie bélica.",
              c: "Análisis formal y estilístico (0,75 p.): estructurado a modo de gran tríptico o friso clásico con una marcada pirámide central (cuyo vértice culmina en el quinqué y la bombilla-ojo), el cuadro adopta una estricta paleta monocroma de blancos, negros y grises que intensifica el dramatismo trágico y evoca la fotografía periodística de prensa. Picasso funde la fragmentación geométrica cubista (planos simultáneos, ausencia de profundidad tradicional, espacio híbrido interior-exterior) con la deformación desgarrada expresionista y ecos surrealistas. Su iconografía articula figuras arquetípicas: la madre con su hijo muerto (eco de la Piedad), el toro impasible, el caballo herido y agonizante, el guerrero caído con espada rota y una flor naciente (esperanza), la mujer que irrumpe con el quinqué y el edificio en llamas a la derecha."
            }
          }
        ]
      },
      bloque3: {
        title: "Bloque III. Comparativa de dos obras (2 puntos)",
        instructions: "Elija una de las dos parejas (opción A o B) y realice un análisis comparado: a) identificación de ambas obras (0,50 p.) y b) relación formal, iconográfica, técnica y contextual (1,50 p.).",
        options: [
          {
            label: "Opción A",
            leftWorkId: "doriforo",
            rightWorkId: "laocoonte",
            title: "Del equilibrio clásico al dramatismo helenístico: Doríforo frente a Laocoonte y sus hijos",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, el Doríforo («portador de lanza») de Policleto (original en bronce c. 450–440 a. C.; copia romana en mármol del Museo Arqueológico Nacional de Nápoles), pleno clasicismo griego del siglo V a. C. A la derecha, Laocoonte y sus hijos, obra de los escultores rodios Agesandro, Polidoro y Atenodoro (original helenístico de los siglos II–I a. C. / copia marmórea en los Museos Vaticanos), periodo helenístico (escuela de Rodas).",
              b: "Análisis comparado (1,50 p.): ambas obras representan desnudos masculinos heroicos en mármol de extraordinario dominio anatómico, pero encarnan dos polos estéticos opuestos de la escultura griega. El Doríforo plasma el ethos clásico y la racionalidad matemática del Canon de Policleto: figura exenta única, proporción ideal de siete cabezas, rostro sereno e inexpresivo, composición cerrada y equilibrio dinámico mediante el contraposto (ritmo cruzado de pierna activa y pasiva). Por el contrario, el Laocoonte expresa el pathos helenístico en su grado extremo: grupo escultórico complejo de composición abierta y piramidal marcada por tensiones diagonales, torsión violenta del torso, musculatura hipertrofiada y profundo patetismo facial (ceño fruncido, boca entreabierta por el dolor físico y moral ante las serpientes marinas). Frente a la luz suave y el volumen contenido del siglo V a. C., el helenismo excava profundos claroscuros en cabellos, pliegues y músculos, abriendo el camino que siglos después inspiraría a Miguel Ángel y al Barroco."
            }
          },
          {
            label: "Opción B",
            leftWorkId: "david_donatello",
            rightWorkId: "david_bernini",
            title: "Evolución escultórica del Renacimiento al Barroco: David de Donatello frente a David de Bernini",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, David de Donatello (c. 1440, bronce, Museo del Bargello, Florencia), Renacimiento italiano del Quattrocento. A la derecha, David de Gian Lorenzo Bernini (1623–1624, mármol, Galería Borghese, Roma), Barroco italiano del siglo XVII.",
              b: "Análisis comparado (1,50 p.): aunque ambos representan al joven héroe bíblico vencedor de Goliat, muestran con claridad el tránsito del idealismo humanista renacentista a la teatralidad dinámica barroca. Donatello elige el momento posterior a la victoria —reposo sereno con el pie apoyado sobre la cabeza de Goliat—, recupera el primer desnudo exento de tamaño natural desde la Antigüedad en bronce pulido, aplica un elegante contraposto praxiteliano de silueta cerrada, anatomía adolescente delicada y expresión ensimismada bajo el sombrero toscano. Bernini, en cambio, selecciona el instante fugaz de máxima tensión física durante el combate: el cuerpo gira en violenta diagonal helicoidal al tensar la honda, los músculos se contraen, el rostro frunce el ceño mordiéndose el labio y la figura rompe el espacio cerrado para invadir el entorno del espectador (que queda situado virtualmente en el lugar de Goliat). Frente a la calma intelectual florentina y la superficie lisa del bronce, Bernini despliega virtuosismo táctil en el mármol, diagonales abiertas y emoción contrarreformista."
            }
          }
        ]
      },
      bloque4: {
        title: "Bloque IV. Cuestiones semiabiertas: vocabulario e identificación rápida (2 puntos · 0,25 puntos cada una)",
        instructions: "Responda a ocho de las diez cuestiones propuestas (en esta solución modelo se presentan resueltas las diez para el estudio completo).",
        items: [
          {
            number: 1,
            type: "Definición",
            prompt: "Defina con precisión el término «éntasis».",
            answer: "Ligero abombamiento o ensanchamiento convexo en la zona central del fuste de una columna clásica (especialmente dórica), utilizado como refinamiento óptico para corregir la ilusión de estrechamiento o concavidad a distancia."
          },
          {
            number: 2,
            type: "Definición",
            prompt: "Defina el concepto arquitectónico de «pechina».",
            answer: "Cada uno de los cuatro triángulos esféricos curvos que permiten pasar de una planta cuadrada al anillo circular de una cúpula o tambor, trasladando su peso a cuatro pilares angulares (solución culminada en Santa Sofía de Constantinopla)."
          },
          {
            number: 3,
            type: "Definición",
            prompt: "Defina el término «arbotante» y señale su función.",
            answer: "Arco exterior inclinado propio de la arquitectura gótica que recibe los empujes laterales de las bóvedas de crucería de la nave central y los transmite hacia los contrafuertes exteriores, liberando al muro para abrir vidrieras."
          },
          {
            number: 4,
            type: "Definición",
            prompt: "Defina «tenebrismo» en la pintura barroca.",
            answer: "Recurso lumínico iniciado por Caravaggio consistente en violentos contrastes de claroscuro mediante un foco intenso y dirigido de luz que recorta las figuras sobre un fondo sumido en oscuridad profunda."
          },
          {
            number: 5,
            type: "Definición",
            prompt: "Defina «ready-made» en las vanguardias del siglo XX.",
            answer: "Objeto industrial cotidiano fabricado en serie que el artista (Marcel Duchamp desde 1913) descontextualiza, elige y presenta como obra de arte (por ejemplo, La fuente), desplazando el valor artesanal hacia la idea conceptual."
          },
          {
            number: 6,
            type: "Identificación visual",
            image: "assets/glosario/alfiz.jpg",
            prompt: "Identifique el elemento arquitectónico rectangular que enmarca el arco de herradura en la fotografía y el estilo al que pertenece.",
            answer: "Alfiz (moldura rectangular que enmarca exteriormente un arco de herradura bícromo delimitando las albanegas), característico del arte islámico hispanomusulmán (califal, Mezquita de Córdoba) y del mozárabe y mudéjar."
          },
          {
            number: 7,
            type: "Identificación visual",
            image: "assets/glosario/boveda_cruceria.jpg",
            prompt: "Identifique el tipo de cubierta abovedada mostrada en la imagen y su periodo artístico.",
            answer: "Bóveda de crucería compleja (estrellada, con nervios diagonales, terceletes y combados), característica del arte gótico (especialmente Gótico tardío o flamígero)."
          },
          {
            number: 8,
            type: "Identificación visual",
            image: "assets/obras/flautista_santa_clara.jpg",
            prompt: "Indique título, cronología aproximada, procedencia y estilo de esta obra del repertorio oficial de la Región de Murcia.",
            answer: "La flautista de Santa Clara la Real (palacio de Ibn Mardanis, Murcia), siglo XII (periodo taifa mardanisí), arte islámico andalusí (pintura figurativa cortesana al temple sobre estuco)."
          },
          {
            number: 9,
            type: "Identificación visual",
            image: "assets/obras/escuela_atenas.jpg",
            prompt: "Indique título, autor, cronología y estilo de la obra reproducida.",
            answer: "La Escuela de Atenas, Rafael Sanzio (1509–1511), fresco de la Stanza della Segnatura (Vaticano), Renacimiento italiano (Alto Renacimiento / Cinquecento)."
          },
          {
            number: 10,
            type: "Identificación visual",
            image: "assets/obras/pabellon_barcelona.jpg",
            prompt: "Indique nombre del edificio, autoría, año y tendencia arquitectónica.",
            answer: "Pabellón de Alemania en Barcelona, Ludwig Mies van der Rohe y Lilly Reich (1929), Movimiento Moderno / Arquitectura racionalista (Estilo Internacional)."
          }
        ]
      }
    }
  },

  {
    id: "modelo-2",
    code: "Modelo de examen 2",
    title: "Convocatoria extraordinaria tipo · Urbanismo romano, Renacimiento, Barroco e Impresionismo",
    subtitle: "Modelo completo resuelto (10 puntos) con obras del patrimonio nacional, internacional y murciano.",
    duration: "90 minutos",
    blocks: {
      bloque1: {
        title: "Bloque I. Desarrollo de un tema a partir de una imagen (3 puntos)",
        instructions: "Elija una de las dos opciones propuestas (A o B) y desarrolle el tema siguiendo los tres apartados evaluables de la PAU.",
        options: [
          {
            label: "Opción A",
            topicTitle: "Arquitectura y urbanismo en Roma",
            workId: "panteon",
            prompt: "A partir de la imagen propuesta (Panteón de Roma), desarrolle el tema «Arquitectura y urbanismo en Roma», analizando sus principios constructivos, materiales, trazado urbano y principales tipologías civiles y religiosas.",
            solution: {
              a: "Identificación, mentalidad y revolución técnica (1,50 p.): la lámina muestra el Panteón de Agripa reconstruido por Adriano (118–125 d. C.) en Roma, síntesis perfecta del pórtico octástilo corintio y la gran rotonda cupulada (esfera inscrita en cilindro de 43,30 m de diámetro y altura). La arquitectura romana se rige por el pragmatismo, la utilidad pública y la propaganda estatal (romanización), sintetizados por Vitruvio en firmitas, utilitas y venustas. Frente al sistema arquitrabado griego, Roma revoluciona la ingeniería mediante el hormigón romano (opus caementicium con arena puzolana), el ladrillo (opus testaceum) y el dominio del arco de medio punto, la bóveda de cañón, la bóveda de arista y la cúpula semiesférica (aligerada progresivamente en el Panteón mediante piedra pómez, casetones y óculo de 9 metros), relegando los órdenes griegos —más los órdenes toscano y compuesto— a función ornamental adosada al muro.",
              b: "Urbanismo y tipologías monumentales (1,00 p.): las ciudades de nueva fundación adoptan el trazado ortogonal en cuadrícula heredado del campamento militar (castrum) en torno al cardo maximus (norte-sur) y al decumanus maximus (este-oeste), situando en su cruce el foro (corazón político, religioso y comercial). Sus tipologías abarcan: templos pseudoperípteros sobre alto podio con escalinata frontal (Maison Carrée) y circulares (Panteón); basílicas judiciales y mercantiles (Majencio); edificios exentos de espectáculos (anfiteatros como el Coliseo con superposición de órdenes, teatros como Cartagena y Mérida, y circos); termas con hipocausto (Caracalla); monumentos conmemorativos (arcos de triunfo y columnas historiadas como la de Trajano); grandes obras de ingeniería (calzadas, puentes como Alcántara y acueductos como el de Segovia en granito a hueso); y tipologías domésticas (domus patricia, insulae plurifamiliares y villae).",
              c: "Trascendencia histórica (0,50 p.): el pragmatismo constructivo, la concepción del espacio interior abovedado y la planificación viaria romana configuraron la base técnica y urbana de Europa, renaciendo directamente en el Románico, el Renacimiento (Brunelleschi, Bramante, Palladio) y el Neoclasicismo."
            }
          },
          {
            label: "Opción B",
            topicTitle: "La pintura barroca en Italia y España: Caravaggio y Velázquez",
            workId: "las_meninas",
            prompt: "A partir de la imagen propuesta (Las Meninas), desarrolle el tema de la pintura barroca del siglo XVII analizando sus rasgos generales y comparando las aportaciones esenciales de Italia (Caravaggio y Carracci) y España (Velázquez, Ribera, Zurbarán y Murillo).",
            solution: {
              a: "Identificación y claves del Barroco pictórico (1,50 p.): la imagen reproduce Las Meninas (1656, Museo del Prado), obra cumbre de Diego Velázquez y del Barroco español. El arte barroco del siglo XVII responde al impulso propagandístico de la Iglesia de la Contrarreforma (Concilio de Trento) y de las monarquías absolutas, apelando a la emoción sensorial, el naturalismo verosímil, la teatralidad, el movimiento diagonal y el dominio dramático de la luz y el color (supremacía de la mancha sobre el dibujo).",
              b: "Focos italiano y español (1,00 p.): en Italia coexisten dos grandes vías: el naturalismo tenebrista de Caravaggio (La vocación de San Mateo), con modelos populares reales y violentos focos diagonales de luz —seguido por Artemisia Gentileschi—, frente al clasicismo luminoso y decorativo de Annibale Carracci (Triunfo de Baco y Ariadna en la Galería Farnesio) y el ilusionismo de bóvedas. En la España del Siglo de Oro predomina un sobrio naturalismo de hondo contenido religioso y retratístico (Ribera, Zurbarán, Murillo), coronado por Diego Velázquez en la corte de Felipe IV: tras una etapa sevillana tenebrista y su asimilación del color veneciano en Italia, alcanza en Las Meninas y Las hilanderas la cima de la perspectiva aérea (atmósfera viva entre planos), la pincelada suelta «alla prima», la captación del instante fugaz y la reivindicación intelectual del pintor (autorretrato con la cruz de Santiago y juego óptico del espejo con los monarcas).",
              c: "Proyección histórica (0,50 p.): la técnica libre y óptica de Velázquez y el claroscuro dramático de Caravaggio y Rembrandt sentaron las bases de la pintura moderna europea, inspirando directamente a Goya, Manet, los impresionistas y Picasso."
            }
          }
        ]
      },
      bloque2: {
        title: "Bloque II. Comentario de dos obras de arte (3 puntos · 1,50 puntos cada lámina)",
        instructions: "Elija y comente dos de las tres obras propuestas según la rúbrica oficial (identificación, contexto y análisis formal).",
        laminas: [
          {
            label: "Lámina 1",
            workId: "mezquita_cordoba",
            solution: {
              a: "Identificación (0,25 p.): interior de la sala de oración (haram) de la Mezquita Aljama de Córdoba, iniciada por Abd al-Rahman I en 786 y ampliada sucesivamente por Abd al-Rahman II, Al-Hakam II (961–966) y Almanzor (987). Arte islámico hispanomusulmán (emirato y califato omeya de Córdoba).",
              b: "Contexto histórico-artístico (0,50 p.): tras el establecimiento del emirato independiente de Córdoba (756) y la posterior proclamación del Califato por Abd al-Rahman III (929), Córdoba se convirtió en una de las metrópolis más cultas y populosas de Europa y el Mediterráneo. La gran mezquita simbolizó el poder político y religioso omeya frente a Bagdad y al Occidente cristiano, integrando herencia romana, visigoda, siria y bizantina.",
              c: "Análisis formal y estilístico (0,75 p.): organizada en planta hipóstila rectangular precedida por un sahn descubierto y orientada hacia la qibla (excepcionalmente al sur/sureste), la gran genialidad estructural de su sala de oración reside en el sistema de doble arquería superpuesta: para ganar altura y luminosidad reutilizando fustes romanos y visigodos cortos, se dispusieron pilares sobre los capiteles enlazados por arcos de herradura inferiores de entibo y arcos de medio punto superiores, alternando dovelas bícromas de piedra caliza blanca y ladrillo rojo (inspiración en el acueducto romano de Mérida). En la ampliación de Al-Hakam II el lenguaje alcanza máxima suntuosidad con arcos polilobulados entrecruzados, bóvedas califales de nervios que no se cruzan en el centro y mosaicos bizantinos dorados en el mihrab."
            }
          },
          {
            label: "Lámina 2",
            workId: "oracion_huerto_salzillo",
            solution: {
              a: "Identificación (0,25 p.): La oración en el huerto, paso procesional realizado por Francisco Salzillo en 1754 para la Real y Muy Ilustre Cofradía de Nuestro Padre Jesús Nazareno de Murcia (Museo Salzillo, Murcia). Escultura barroca española del siglo XVIII (escuela murciana).",
              b: "Contexto histórico-artístico (0,50 p.): hijo del escultor napolitano Nicolás Salzillo, Francisco Salzillo lideró en la Murcia ilustrada del siglo XVIII un brillante taller familiar que renovó la imaginería procesional española, respondiendo al fervor de las cofradías penitenciales barrocas bajo un clima estético más luminoso, amable y teatral de sensibilidad rococó, muy distinto del patetismo desgarrado castellano del siglo XVII.",
              c: "Análisis formal y estilístico (0,75 p.): grupo escultórico de bulto redondo tallado en madera policromada (encarnaciones pulidas, estofado en oro y paños encolados) concebido para ser contemplado desde todos los ángulos durante la procesión del Viernes Santo. Articula dos niveles espaciales y expresivos contrastados: en la parte superior, una composición diagonal abierta enfrenta al ángel confortador —de gran belleza juvenil, postura dinámica y alas desplegadas que señalan el cáliz de la Pasión— con un Cristo arrodillado, sereno y conmovedor; en la parte inferior, bajo una palmera real, los tres apóstoles (San Pedro, Santiago y San Juan) duermen con extraordinario naturalismo anatómico y variedad gestual. Destaca la armonía cromática brillante y la perfecta fusión escenográfica entre drama devocional y gracia mediterránea."
            }
          },
          {
            label: "Lámina 3",
            workId: "impresion_sol_naciente",
            solution: {
              a: "Identificación (0,25 p.): Impresión, sol naciente (Impression, soleil levant), óleo sobre lienzo pintado por Claude Monet en 1872 (Museo Marmottan Monet, París). Impresionismo francés.",
              b: "Contexto histórico-artístico (0,50 p.): presentada en 1874 en la primera exposición independiente celebrada en el estudio del fotógrafo Nadar al margen del Salón oficial de París, esta obra dio nombre al movimiento tras el artículo satírico del crítico Louis Leroy. Nace en el contexto de la transformación burguesa e industrial de Francia, la disponibilidad de tubos metálicos de óleo para pintar al aire libre (au plein air), la difusión de la fotografía y las teorías científicas del color de Chevreul.",
              c: "Análisis formal y estilístico (0,75 p.): Monet abandona el dibujo nítido, la perspectiva tradicional y el acabado académico para capturar la atmósfera cambiante del amanecer en el puerto industrial de El Havre (siluetas borrosas de grúas, chimeneas humeantes y barcas). La obra se construye mediante pinceladas sueltas, rápidas y yuxtapuestas de color puro que el espectador funde ópticamente a distancia. Predominan las armonías frías de azules, malvas y grises neblinosos, rotas únicamente por el disco naranja intenso del sol y sus reflejos vibrantes horizontales sobre el agua (contraste de colores complementarios azul-naranja), demostrando que el verdadero protagonista del cuadro es la luz efímera."
            }
          }
        ]
      },
      bloque3: {
        title: "Bloque III. Comparativa de dos obras (2 puntos)",
        instructions: "Elija una de las dos parejas (opción A o B) y analice semejanzas y diferencias formales, técnicas, iconográficas y contextuales.",
        options: [
          {
            label: "Opción A",
            leftWorkId: "san_clemente_tahull",
            rightWorkId: "escuela_atenas",
            title: "De la abstracción simbólica medieval al espacio racional renacentista: San Clemente de Tahüll frente a La Escuela de Atenas",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, Pantocrátor del ábside de San Clemente de Tahüll, obra del Maestro de Tahüll (1123, pintura al fresco trasladada al MNAC de Barcelona), pintura románica catalana. A la derecha, La Escuela de Atenas de Rafael Sanzio (1509–1511, fresco de la Stanza della Segnatura, Palacio Apostólico Vaticano), Renacimiento italiano del Cinquecento.",
              b: "Análisis comparado (1,50 p.): ambas obras son cumbres de la pintura mural al fresco, pero reflejan dos concepciones radicalmente opuestas del mundo y del espacio. En Tahüll (teocentrismo medieval, Biblia pauperum), el Maestro de Tahüll renuncia a cualquier ilusión de profundidad: gruesos trazos negros encierran colores planos saturados, el fondo se reduce a bandas cromáticas horizontales, la anatomía se geometriza simétricamente y rige la perspectiva jerárquica (Cristo en mandorla domina a escala sobrehumana rodeado del Tetramorfos). En cambio, Rafael materializa el antropocentrismo humanista del Alto Renacimiento: construye una grandiosa caja arquitectónica abovedada con perspectiva lineal matemática convergente en Platón y Aristóteles, modela volúmenes anatómicos naturalistas y equilibrados con luz clara y homogénea, individualiza gestos y rostros (retratando a artistas contemporáneos) y armoniza la filosofía clásica con la verdad cristiana."
            }
          },
          {
            label: "Opción B",
            leftWorkId: "pabellon_barcelona",
            rightWorkId: "casa_cascada",
            title: "Dos caminos de la arquitectura del siglo XX: Pabellón de Barcelona (Racionalismo) frente a Casa de la Cascada (Organicismo)",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, Pabellón de Alemania para la Exposición Internacional de Barcelona, diseñado por Ludwig Mies van der Rohe y Lilly Reich (1929; reconstruido en 1986), Arquitectura racionalista (Movimiento Moderno). A la derecha, la Casa Kaufmann o Casa de la Cascada (Fallingwater, Pensilvania), obra de Frank Lloyd Wright (1936–1939), Arquitectura orgánica.",
              b: "Análisis comparado (1,50 p.): ambos edificios rechazan el historicismo académico, adoptan la planta libre y fluida sin habitaciones cerradas, prescinden de ornamentación añadida y dominan los materiales industriales modernos (acero, hormigón armado y grandes paños de vidrio). Sin embargo, divergen profundamente en su relación con la naturaleza y la materia. Mies van der Rohe aplica el rigor geométrico cartesiano del lema «menos es más»: un prisma autónomo sobre podio de travertino, cubierta plana finísima sobre ocho pilares metálicos cruciformes cromados y muros pantalla de mármol, ónice y vidrio reflejados en estanques controlados. Frank Lloyd Wright, por el contrario, subordina la geometría al entorno vivo del bosque y del arroyo Bear Run: ancla el núcleo en piedra local de la propia cantera y proyecta audaces terrazas horizontales de hormigón armado en voladizo directamente sobre la cascada, integrando luz, agua, roca y calidez doméstica en un organismo unitario."
            }
          }
        ]
      },
      bloque4: {
        title: "Bloque IV. Cuestiones semiabiertas: vocabulario e identificación rápida (2 puntos · 0,25 puntos cada una)",
        instructions: "Responda a ocho de las diez cuestiones propuestas (todas resueltas en esta guía).",
        items: [
          {
            number: 1,
            type: "Definición",
            prompt: "Defina el término «contraposto» en escultura.",
            answer: "Disposición armónica de la figura humana de pie en la que el peso recae sobre una pierna tensa mientras la otra se flexiona libremente, provocando una ligera inclinación compensada en sentido contrario de caderas y hombros (formulada por Policleto en el Doríforo)."
          },
          {
            number: 2,
            type: "Definición",
            prompt: "Defina «girola» o «deambulatorio».",
            answer: "Pasillo abovedado semicircular o poligonal que prolonga las naves laterales rodeando el presbiterio detrás del altar mayor, permitiendo a los fieles y peregrinos circular y venerar las reliquias en las capillas radiales."
          },
          {
            number: 3,
            type: "Definición",
            prompt: "Defina «sfumato» (esfumado) en la pintura del Renacimiento.",
            answer: "Técnica pictórica perfeccionada por Leonardo da Vinci que consiste en difuminar suavemente los contornos mediante veladuras sutiles de luz y sombra para fundir las figuras con la atmósfera y potenciar la sensación de volumen real."
          },
          {
            number: 4,
            type: "Definición",
            prompt: "Defina «mocárabe» en la arquitectura islámica.",
            answer: "Elemento decorativo prismático y colgante de yeso o madera dispuesto en forma de estalactitas yuxtapuestas en bóvedas, arcos y capiteles para multiplicar los efectos lumínicos (característico de la Alhambra nazarí)."
          },
          {
            number: 5,
            type: "Definición",
            prompt: "Defina «perspectiva aérea» en la pintura moderna.",
            answer: "Recurso pictórico que simula la profundidad real representando la densidad del aire interpuesto entre el ojo y los objetos: los planos lejanos pierden nitidez, contraste y saturación tonal (culminado por Velázquez en Las Meninas)."
          },
          {
            number: 6,
            type: "Identificación visual",
            image: "assets/glosario/cariatide.jpg",
            prompt: "Identifique el elemento arquitectónico-escultórico de la imagen y el templo donde se encuentra.",
            answer: "Cariátides (estatuas femeninas que actúan como columnas soportando un entablamento jónico), pertenecientes al pórtico sur del Erecteion en la Acrópolis de Atenas (siglo V a. C.)."
          },
          {
            number: 7,
            type: "Identificación visual",
            image: "assets/glosario/columna_salomonica.jpg",
            prompt: "Identifique el tipo de columna de la imagen y el periodo estilístico característico.",
            answer: "Columna salomónica (de fuste helicoidal o retorcido en espiral), elemento paradigmático del dinamismo de la arquitectura barroca (popularizada por Bernini en el Baldaquino de San Pedro)."
          },
          {
            number: 8,
            type: "Identificación visual",
            image: "assets/obras/augusto_prima_porta.jpg",
            prompt: "Indique título, cronología aproximada, tipología y estilo de esta escultura.",
            answer: "Augusto de Prima Porta, c. 20 a. C. (copia en mármol de original en bronce, Museos Vaticanos), retrato imperial toracato (con coraza) de propaganda política, Arte romano (Alto Imperio augusteo)."
          },
          {
            number: 9,
            type: "Identificación visual",
            image: "assets/obras/autorretrato_gentileschi.jpg",
            prompt: "Indique título, autora, cronología aproximada y estilo de la obra.",
            answer: "Autorretrato como alegoría de la Pintura (La Pittura), Artemisia Gentileschi (c. 1638–1639, Royal Collection), pintura barroca italiana de tradición caravaggista."
          },
          {
            number: 10,
            type: "Identificación visual",
            image: "assets/obras/noche_estrellada.jpg",
            prompt: "Indique título, autor, año y corriente artística de la obra.",
            answer: "La noche estrellada, Vincent van Gogh (1889, MoMA de Nueva York), Postimpresionismo (precursor directo del Expresionismo)."
          }
        ]
      }
    }
  },

  {
    id: "modelo-3",
    code: "Modelo de examen 3",
    title: "Simulacro integral · Arte islámico, Goya, Realismo y arte contemporáneo",
    subtitle: "Modelo completo resuelto (10 puntos) centrado en temas frecuentes de la Edad Media, siglos XIX y XX y actualidad.",
    duration: "90 minutos",
    blocks: {
      bloque1: {
        title: "Bloque I. Desarrollo de un tema a partir de una imagen (3 puntos)",
        instructions: "Elija una de las dos opciones propuestas (A o B) y redacte el tema con rigor académico siguiendo los apartados de la PAU.",
        options: [
          {
            label: "Opción A",
            topicTitle: "Francisco de Goya: tradición, ruptura y modernidad",
            workId: "fusilamientos_3_mayo",
            prompt: "A partir de la imagen propuesta (El 3 de mayo de 1808 en Madrid), desarrolle el tema sobre Francisco de Goya, analizando su evolución estilística, técnicas pictóricas y de grabado, y su papel como padre de la pintura moderna.",
            solution: {
              a: "Identificación y evolución vital y estilística (1,50 p.): la lámina reproduce El 3 de mayo de 1808 en Madrid (Los fusilamientos, 1814, Museo del Prado), obra maestra de Francisco de Goya y Lucientes (1746–1828). Formado entre el Barroco tardío y el Neoclasicismo académico, Goya atravesó una evolución radical marcada por la crisis del Antiguo Régimen, su sordera (1792–1793) y la Guerra de la Independencia: 1) etapa luminosa y costumbrista de los Cartones para tapices (El quitasol); 2) madurez retratística de aguda penetración psicológica como Primer Pintor de Cámara (La familia de Carlos IV, La maja desnuda); 3) denuncia bélica y sátira ilustrada (El 2 y El 3 de mayo de 1808); 4) pesimismo visionario y deformación grotesca en las Pinturas Negras de la Quinta del Sordo (Saturno devorando a su hijo); y 5) pincelada libre y vibrante del exilio en Burdeos (La lechera de Burdeos).",
              b: "Análisis técnico y aportaciones en El 3 de mayo y los grabados (1,00 p.): en Los fusilamientos Goya subvierte la pintura de historia académica: no exalta a un héroe clásico sino a víctimas anónimas aterradas —con el hombre de camisa blanca y brazos en cruz como mártir laico—, oponiendo su humanidad individualizada a la línea mecánica y sin rostro de los soldados franceses. Un único foco artificial (el farol) construye violentos contrastes expresionistas con pincelada rápida, pastosa y casi gestual. Paralelamente, sus cuatro series de grabados al aguafuerte y aguatinta (Los Caprichos, Los desastres de la guerra, La tauromaquia y Los disparates) le otorgaron plena libertad para criticar la superstición, la tiranía y la violencia.",
              c: "Legado en la modernidad (0,50 p.): independiente de cualquier escuela rígida («en la naturaleza no hay líneas, solo masas de luz y sombra»), Goya anticipó el Romanticismo dramático, el Realismo crudo, la pincelada libre del Impresionismo, el Expresionismo de las Pinturas Negras y el universo onírico del Surrealismo."
            }
          },
          {
            label: "Opción B",
            topicTitle: "Las vanguardias históricas del siglo XX: del Expresionismo y el Cubismo al Dadaísmo y el Surrealismo",
            workId: "mesa_musico_gris",
            prompt: "A partir de la imagen propuesta (La mesa del músico de Juan Gris), desarrolle el tema de las primeras vanguardias pictóricas del siglo XX, explicando sus causas históricas, rupturas técnicas y principales movimientos y autores.",
            solution: {
              a: "Identificación y crisis de la representación tradicional (1,50 p.): la imagen corresponde a La mesa del músico (1914, óleo y papier collé sobre lienzo, Museo Reina Sofía), obra representativa del Cubismo sintético de Juan Gris. A inicios del siglo XX, la consolidación de la fotografía y el cine, la teoría de la relatividad, el psicoanálisis de Freud y la convulsión social que desembocaría en la Primera Guerra Mundial provocaron la ruptura definitiva con la mímesis y la perspectiva renacentista, dando paso a sucesivos «ismos» experimentales agrupados en manifiestos.",
              b: "Recorrido por los grandes movimientos de vanguardia (1,00 p.): 1) Fauvismo (Matisse, 1905): liberación explosiva y arbitraria del color plano; 2) Expresionismo (Munch con El grito, Die Brücke, Der Blaue Reiter): deformación emotiva y subjetividad angustiosa; 3) Cubismo (Picasso, Braque y Juan Gris desde Las señoritas de Aviñón, 1907): descomposición geométrica y multiplicidad simultánea de puntos de vista en su fase analítica y reconstrucción con planos coloreados y collage en la fase sintética (La mesa del músico), sintetizado luego con el expresionismo en el Guernica; 4) Futurismo (Boccioni): exaltación del movimiento y la máquina; 5) Abstracción pura (lírica de Kandinsky y geométrica de Malévich y Mondrian); 6) Dadaísmo (Marcel Duchamp y el ready-made en La fuente, 1917): provocación anticonvencional y primacía de la idea; y 7) Surrealismo (Breton, Miró, Dalí, Magritte y el universo biográfico de Frida Kahlo en Las dos Fridas).",
              c: "Proyección hacia la posguerra (0,50 p.): estas rupturas sentaron la base de toda la creación posterior a 1945 —desde el Expresionismo abstracto de Pollock y el Pop Art de Warhol hasta el Land Art, la performance y el videoarte contemporáneo."
            }
          }
        ]
      },
      bloque2: {
        title: "Bloque II. Comentario de dos obras de arte (3 puntos · 1,50 puntos cada lámina)",
        instructions: "Elija y comente dos de las tres obras propuestas estructurando su respuesta en identificación, contexto y análisis formal.",
        laminas: [
          {
            label: "Lámina 1",
            workId: "santa_maria_naranco",
            solution: {
              a: "Identificación (0,25 p.): Santa María del Naranco (monte Naranco, Oviedo, Asturias), construida entre 842 y 848 por mandato del rey Ramiro I. Arquitectura prerrománica española (arte asturiano, periodo ramirense).",
              b: "Contexto histórico-artístico (0,50 p.): concebida originalmente no como iglesia sino como aula regia o pabellón palatino de representación del reino cristiano de Asturias (junto a la iglesia de San Miguel de Lillo), refleja el intento de Ramiro I de dotar a su monarquía de prestigio áulico y continuidad respecto a Roma y Toledo frente al emirato cordobés.",
              c: "Análisis formal y estilístico (0,75 p.): edificio de planta rectangular muy alargada en dos pisos superpuestos (cripta baja abovedada y gran sala noble superior abierta en los extremos por dos miradores de triple arquería). Constituye un precedente directo del Románico porque aboveda íntegramente ambos niveles con bóveda de cañón reforzada por arcos fajones que descargan sobre arquerías ciegas interiores y contrafuertes exteriores estriados. Destacan el uso característico del arco peraltado de medio punto, las columnas sogueadas de inspiración oriental, los capiteles troncopiramidales y los medallones circulares esculpidos en las enjutas."
            }
          },
          {
            label: "Lámina 2",
            workId: "juramento_horacios",
            solution: {
              a: "Identificación (0,25 p.): El juramento de los Horacios, óleo sobre lienzo de Jacques-Louis David (1784, Museo del Louvre, París). Pintura neoclásica francesa.",
              b: "Contexto histórico-artístico (0,50 p.): pintado en Roma por encargo real pocos años antes de la Revolución francesa de 1789, se convirtió de inmediato en emblema moral de la Ilustración y del ideal cívico republicano frente al lujo frívolo del Rococó aristocrático. Retoma el relato de Tito Livio en el que los tres hermanos Horacios juran ante su padre defender Roma hasta la muerte frente a los Curiacios de Alba Longa.",
              c: "Análisis formal y estilístico (0,75 p.): composición de extraordinaria claridad geométrica organizada en friso paralelo al plano del cuadro, dentro de una caja arquitectónica austera cerrada por tres arcos de medio punto sobre columnas toscanas (cuyo número tripartito ordena los tres grupos de figuras). La perspectiva lineal converge exactamente en las empuñaduras de las espadas alzadas por el padre. Rige la primacía absoluta del dibujo nítido y escultórico sobre el color, la luz fría lateral y un deliberado contraste expresivo entre la rigidez angular y heroica de los varones a la izquierda y el desmayo curvo y melancólico de las mujeres a la derecha, subordinando la emoción privada al deber patriótico."
            }
          },
          {
            label: "Lámina 3",
            workId: "marilyn_warhol",
            solution: {
              a: "Identificación (0,25 p.): Díptico de Marilyn / Serie de Marilyn Monroe, obra de Andy Warhol realizada en 1962 (serigrafía y acrílico sobre lienzo). Pop Art estadounidense.",
              b: "Contexto histórico-artístico (0,50 p.): tras el predominio subjetivo del Expresionismo abstracto en Nueva York, el Pop Art de los años sesenta vuelve la mirada hacia la sociedad de consumo masivo, la publicidad, el cómic y el star-system de Hollywood. Realizada inmediatamente después de la muerte de la actriz en agosto de 1962 a partir de un fotograma publicitario de la película Niágara (1953), la serie analiza la transformación del ser humano en mercancía icónica.",
              c: "Análisis formal y estilístico (0,75 p.): Warhol abandona la pincelada gestual única para emplear la serigrafía fotomecánica industrial desde su taller The Factory, repitiendo en retícula seriada el mismo rostro con colores planos, ácidos y artificiales (amarillo, turquesa, magenta) deliberadamente desplazados respecto al registro negro. La repetición obsesiva —que en el Díptico enfrenta una mitad en color vibrante con otra en blanco y negro progresivamente desvanecido— vacía de emotividad el rostro y plantea una reflexión ambigua e irónica sobre la celebridad efímera, la muerte y la estandarización cultural."
            }
          }
        ]
      },
      bloque3: {
        title: "Bloque III. Comparativa de dos obras (2 puntos)",
        instructions: "Elija una de las dos parejas (opción A o B) y analice sus relaciones formales, conceptuales y contextuales.",
        options: [
          {
            label: "Opción A",
            leftWorkId: "caminante_mar_nubes",
            rightWorkId: "taller_pintor",
            title: "De lo sublime romántico a la objetividad social realista: Friedrich frente a Courbet",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, El caminante sobre el mar de nubes de Caspar David Friedrich (c. 1818, Kunsthalle de Hamburgo), Romanticismo alemán. A la derecha, El taller del pintor (alegoría real que determina una fase de siete años de mi vida artística) de Gustave Courbet (1855, Museo de Orsay, París), Realismo francés.",
              b: "Análisis comparado (1,50 p.): ambas obras rompen con el Neoclasicismo académico del siglo XVIII y sitúan al individuo moderno en el centro compositivo, pero encarnan dos cosmovisiones antagónicas del siglo XIX. Friedrich representa la evasión espiritual romántica y el sentimiento de lo sublime: un viajero solitario visto de espaldas (Rückenfigur) contempla desde una cumbre rocosa la inmensidad brumosa e inabarcable de la naturaleza como espejo trascendente del alma, mediante una composición piramidal austera y tonos fríos y vaporosos. Courbet, tras las revoluciones de 1848 y el auge del positivismo, rechaza toda idealización o evasión mística: traslada la escena a un interior cotidiano de taller de escala monumental, donde él mismo pinta un paisaje real rodeado por la sociedad concreta de su tiempo (a la izquierda el pueblo humilde y los marginados; a la derecha sus amigos intelectuales y mecenas), con pincelada densa, empastada y terrosa que proclama el compromiso social y la independencia radical del artista moderno."
            }
          },
          {
            label: "Opción B",
            leftWorkId: "manzanas_naranjas_cezanne",
            rightWorkId: "composicion_1_pollock",
            title: "De la geometrización postimpresionista a la abstracción gestual: Cézanne frente a Pollock",
            solution: {
              a: "Identificación (0,50 p.): a la izquierda, Manzanas y naranjas de Paul Cézanne (c. 1899, Museo de Orsay, París), Postimpresionismo. A la derecha, Composición nº 1 (Number 1A, 1948, MoMA de Nueva York) de Jackson Pollock, Expresionismo abstracto (action painting).",
              b: "Análisis comparado (1,50 p.): aunque distan medio siglo y una conserva la figuración mientras la otra es plenamente abstracta, ambas jalonan la conquista moderna de la autonomía bidimensional del cuadro. En Manzanas y naranjas, Cézanne reacciona contra la disolución luminosa impresionista reconstruyendo la solidez volumétrica de las frutas y telas mediante facetas constructivas de color y rompiendo la perspectiva lineal única (combina vistas frontales y cenitales simultáneas sobre el plano inclinado de la mesa), abriendo la vía del Cubismo. Medio siglo después, en el Nueva York de posguerra, Jackson Pollock culmina la ruptura con el caballete tradicional: abandona toda referencia figurativa y toda jerarquía espacial central («all-over»), extiende el gran lienzo en el suelo y arroja esmaltes mediante la técnica física y automática del dripping, convirtiendo la energía corporal del acto pictórico en la obra misma."
            }
          }
        ]
      },
      bloque4: {
        title: "Bloque IV. Cuestiones semiabiertas: vocabulario e identificación rápida (2 puntos · 0,25 puntos cada una)",
        instructions: "Responda a ocho de las diez cuestiones propuestas (todas resueltas en esta guía).",
        items: [
          {
            number: 1,
            type: "Definición",
            prompt: "Defina «orden gigante» en la arquitectura renacentista y barroca.",
            answer: "Disposición de columnas o pilastras cuya altura abarca dos o más pisos de una fachada o interior, unificando monumentalmente el conjunto (introducido por Alberti y culminado por Miguel Ángel y el Barroco)."
          },
          {
            number: 2,
            type: "Definición",
            prompt: "Defina «estofado» en la escultura española.",
            answer: "Técnica tradicional de policromía sobre madera consistente en aplicar láminas de pan de oro bruñido sobre yeso, cubrirlas con capas de color al temple y raspar después dibujos con un punzón (grafio) para imitar ricos tejidos brocados."
          },
          {
            number: 3,
            type: "Definición",
            prompt: "Defina «schiacciato» en el relieve del Quattrocento.",
            answer: "Relieve escultórico extremadamente plano de sutil gradación de grosor (inventado por Donatello) que logra efectos ilusionistas de perspectiva lineal y profundidad atmosférica sobre mármol o bronce."
          },
          {
            number: 4,
            type: "Definición",
            prompt: "Defina «collage» (o papier collé) en las vanguardias.",
            answer: "Técnica inaugurada en el Cubismo sintético (Picasso, Braque, Juan Gris) que consiste en pegar materiales reales heterogéneos (recortes de prensa, partituras, madera, telas) directamente sobre el soporte pictórico."
          },
          {
            number: 5,
            type: "Definición",
            prompt: "Defina «planta libre» en la arquitectura moderna.",
            answer: "Uno de los cinco puntos de Le Corbusier y base del Racionalismo: al sustentar el edificio mediante pilares independientes de hormigón o acero, los tabiques interiores dejan de ser muros de carga y pueden disponerse o suprimirse con total libertad espacial."
          },
          {
            number: 6,
            type: "Identificación visual",
            image: "assets/glosario/pechina.jpg",
            prompt: "Identifique el elemento constructivo curvo triangular visible bajo el anillo de la cúpula.",
            answer: "Pechina (triángulo esférico que realiza la transición estructural de una planta cuadrada a una cúpula circular), característica del arte bizantino, renacentista y barroco."
          },
          {
            number: 7,
            type: "Identificación visual",
            image: "assets/glosario/mocarabe.jpg",
            prompt: "Identifique el elemento ornamental que forma esta bóveda y el estilo arquitectónico al que pertenece.",
            answer: "Bóveda de mocárabes (prismas estalactíticos colgantes de yeso), característica del arte islámico nazarí (Alhambra de Granada)."
          },
          {
            number: 8,
            type: "Identificación visual",
            image: "assets/obras/cupula_florencia.jpg",
            prompt: "Indique título del elemento arquitectónico, autor, cronología y estilo.",
            answer: "Cúpula de Santa María del Fiore (Catedral de Florencia), Filippo Brunelleschi (1420–1436), Renacimiento italiano (Quattrocento)."
          },
          {
            number: 9,
            type: "Identificación visual",
            image: "assets/obras/torre_eiffel.jpg",
            prompt: "Indique monumento, ingeniero autor, año y corriente arquitectónica.",
            answer: "Torre Eiffel (París), Gustave Eiffel (1889, Exposición Universal de París), Arquitectura del hierro / arquitectura de los ingenieros del siglo XIX."
          },
          {
            number: 10,
            type: "Identificación visual",
            image: "assets/obras/spiral_jetty.jpg",
            prompt: "Indique título, autor, año y tendencia contemporánea de esta intervención.",
            answer: "Spiral Jetty (Gran Lago Salado, Utah), Robert Smithson (1970), Land Art."
          }
        ]
      }
    }
  }
];
