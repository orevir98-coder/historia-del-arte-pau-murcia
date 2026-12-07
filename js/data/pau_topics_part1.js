// Temas oficiales PAU Región de Murcia (Bloque I · 3 puntos) — Parte 1 (Temas 1 al 6)
// Basados íntegramente en los dossieres de "1. Temas de la PAU" (currículo oficial PAU de la Región de Murcia) y cuaderno "Historia del Arte" (currículo oficial PAU de la Región de Murcia)

export const PAU_TOPICS_PART_1 = [
  {
    id: "tema1",
    code: "Tema PAU 1",
    official: true,
    title: "El templo griego",
    chronology: "Siglos VII – II a. C.",
    periodId: "griego",
    examPrompt: "A partir de la imagen propuesta (Partenón), desarrolla las características generales del templo griego, su contexto cultural, sus órdenes, correcciones ópticas, tipologías y evolución.",
    linkedWorkIds: ["partenon", "erecteion"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto histórico-cultural y concepto de belleza (1,50 puntos)",
      paragraphs: [
        "La arquitectura griega constituye el pilar fundacional de la tradición clásica occidental, gestada en la cuenca del mar Egeo, la península balcánica y la costa de Asia Menor, con una intensa irradiación colonial hacia el Mediterráneo central y occidental —especialmente la Magna Grecia en el sur de Italia y Sicilia—. La fragmentación orográfica del territorio balcánico favoreció una organización sociopolítica descentralizada en ciudades-estado independientes (polis). En este marco, y singularmente en la Atenas del siglo V a. C. durante el llamado Siglo de Pericles tras la victoria sobre Persia en las Guerras Médicas, floreció una democracia cívica y mercantil que colocó al ser humano en el centro del universo. La máxima de Protágoras («el hombre es la medida de todas las cosas») resume este humanismo antropocéntrico frente al teocratismo y el colosalismo deshumanizado de Egipto y Mesopotamia.",
        "Este antropocentrismo impregna tanto una religión politeísta de divinidades con virtudes y pasiones humanas como el nacimiento de la filosofía, entendida como tránsito del mito al logos para comprender el mundo mediante la razón. En el plano estético, los griegos no concibieron la belleza como emoción subjetiva ni ornamento superfluo, sino como el orden racional (cosmos) que vence al desorden (caos). Influenciados por el pitagorismo y el platonismo, buscaron corregir las imperfecciones de la naturaleza sensible mediante el cálculo matemático, la simetría (symmetria) y la proporción modular entre las partes y el todo, diseñando edificios estrictamente a escala humana para que la mirada pudiera aprehenderlos con armonía."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: características constructivas, correcciones ópticas y órdenes arquitectónicos (1,00 punto)",
      subsections: [
        {
          title: "1. Sistema arquitrabado, materiales y aparejo",
          text: "La arquitectura griega es eminentemente adintelada o arquitrabada, descartando de forma consciente arcos y bóvedas en la edilicia monumental y fundando su estabilidad en el equilibrio sereno entre soportes verticales (muros y columnas) y elementos horizontales (arquitrabes y cubiertas a dos aguas). Superados la madera y el adobe arcaicos, el material predilecto fue la piedra caliza y, desde la época clásica, el mármol blanco (como el del Pentélico). Los bloques se labraban en sillares regulares escuadrados en aparejo isódomo colocados a hueso (sin argamasa) y unidos mediante grapas internas de plomo y bronce. Originalmente, los frisos, metopas y frontones lucían una viva policromía en rojos, azules, negros y dorados."
        },
        {
          title: "2. Refinamientos y correcciones ópticas",
          text: "Para neutralizar las deformaciones visuales provocadas por la distancia y la luz solar mediterránea, los arquitectos clásicos aplicaron sutiles correcciones matemáticas: el éntasis o ligero abombamiento en el tercio central del fuste para evitar la ilusión de concavidad; la leve inclinación hacia el interior de las columnas para contrarrestar la sensación de desplome; la curvatura convexa del estilóbato y del entablamento para que no parezcan combarse hacia el centro; y el mayor grosor e intercolumnio más estrecho en las columnas angulares, compensando la mayor luminosidad del cielo que recorta sus siluetas."
        },
        {
          title: "3. Los tres órdenes arquitectónicos clásicos",
          text: "El orden codifica la relación armónica entre la columna sustentante y el entablamento sustentado. El orden dórico, nacido en la Grecia continental y la Magna Grecia, expresa severidad y solidez: se asienta sobre un basamento escalonado (crepidoma) rematado por el estilóbato, sin basa; el fuste acanalado en arista viva disminuye hacia arriba y se corona con capitel de collarino, equino convexo y ábaco cuadrado; el entablamento consta de arquitrabe liso, friso alterno de triglifos y metopas y cornisa saliente. El orden jónico, originario de Asia Menor y las islas del Egeo, aporta esbeltez y elegancia: introduce basa moldurada (toros y escocias), fuste estilizado de arista roma, capitel de dos grandes volutas espirales, arquitrabe en tres platabandas escalonadas, friso corrido continuo y cornisa con dentellones. El orden corintio, creado a fines del siglo V a. C. y muy extendido en el helenismo, mantiene basa y entablamento jónicos pero despliega un capitel en forma de cesta o campana invertida envuelto por dos hileras de hojas de acanto y pequeñas volutas angulares (caulículos)."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: estructura espacial, tipologías y evolución histórica (0,50 puntos)",
      subsections: [
        {
          title: "1. Función y planta del templo",
          text: "El templo griego no albergaba asambleas de fieles —los sacrificios y rituales tenían lugar en el altar exterior—, sino que funcionaba como morada de la estatua de la divinidad (agalma) y tesoro cívico. Heredero del megaron micénico, presenta planta rectangular tripartita: pronaos o vestíbulo abierto entre muros prolongados, naos o cella donde se custodiaba la imagen sagrada y opistodomo posterior simétrico para guardar ofrendas. En los testeros se corona con frontones triangulares cuyos tímpanos acogen relieves y esculturas rematados por acróteras."
        },
        {
          title: "2. Clasificación tipológica",
          text: "Según la disposición de las columnas perimetrales se distinguen templos in antis (dos columnas entre los muros de la pronaos), próstilos (pórtico columnado solo en la fachada principal), anfipróstilos (en ambas fachadas cortas), perípteros (rodeados por un peristilo continuo), dípteros (doble hilera perimetral) y tholos (planta circular). Por el número de columnas frontales se denominan dístilos, tetrástilos, hexástilos u octástilos."
        },
        {
          title: "3. Evolución histórica y obras maestras",
          text: "En el periodo arcaico (siglos VII–VI a. C.) se fijan los órdenes en templos dóricos robustos de la Magna Grecia (Templo de Hera I y Templo de Poseidón en Paestum) y gigantescos dípteros jónicos en Asia Menor (Artemisión de Éfeso). El periodo clásico (siglos V–IV a. C.) alcanza la cumbre en la Acrópolis de Atenas bajo Pericles: el Partenón (Ictino, Calícrates y Fidias, 447–432 a. C., dórico, períptero y octástilo en mármol pentélico con correcciones ópticas magistrales), el Erecteion (Mnesicles, orden jónico, planta asimétrica adaptada al desnivel con la Tribuna de las Cariátides), el Templo de Atenea Niké (jónico, tetrástilo y anfipróstilo) y el Tholos de Delfos. Finalmente, el periodo helenístico (siglos IV–II a. C.) abandona la escala cívica por el colosalismo, la escenografía urbana y el auge del orden corintio (Olimpeion de Atenas y Altar de Zeus en Pérgamo)."
        }
      ],
      conclusion: "El templo griego fijó la gramática arquitectónica de Occidente: recuperado por Roma, codificado en el Renacimiento y elevado a norma racional por el Neoclasicismo, sigue encarnando el equilibrio entre razón matemática y belleza visual."
    },
    examChecklist: [
      "Contextualizar en la polis democrática, el humanismo de Protágoras y el concepto matemático de belleza (cosmos y symmetria).",
      "Definir claramente sistema arquitrabado, aparejo isódomo a hueso y enumerar al menos 4 correcciones ópticas.",
      "Diferenciar con precisión técnica los tres órdenes (dórico, jónico y corintio) desde el crepidoma hasta la cornisa.",
      "Explicar la función (morada del dios, culto exterior), partes de la planta (pronaos, naos, opistodomo) y clasificación por columnas.",
      "Ejemplificar las tres etapas citando el Partenón, el Erecteion, Paestum y el Altar de Pérgamo."
    ]
  },
  {
    id: "tema2",
    code: "Tema PAU 2",
    official: true,
    title: "Arquitectura y urbanismo en Roma",
    chronology: "Siglos III a. C. – V d. C.",
    periodId: "romano",
    examPrompt: "A partir de la imagen propuesta (Teatro de Cartagena, Coliseo de Roma o Columna trajana), explica los caracteres generales, la revolución constructiva, el urbanismo y las principales tipologías arquitectónicas de Roma.",
    linkedWorkIds: ["teatro_cartagena", "coliseo", "columna_trajano", "panteon", "acueducto_segovia"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto político, pragmatismo y principios vitruvianos (1,50 puntos)",
      paragraphs: [
        "La arquitectura y el urbanismo de la antigua Roma reflejan directamente la estructura política, el genio jurídico y la capacidad organizativa de un Estado que transitó de la Monarquía (753–509 a. C.) y la República (509–27 a. C.) al Imperio (27 a. C. – 476 d. C.), integrando toda la cuenca del Mediterráneo (Mare Nostrum). Mientras Grecia organizó ciudades independientes guiadas por el idealismo filosófico, Roma articuló un imperio territorial centralizado y cosmopolita en el que la arquitectura actuó como herramienta decisiva de romanización, cohesión cívica y propaganda imperial, consolidada durante la Pax Romana de Augusto.",
        "Frente al templo griego concebido como escultura exterior a escala humana, la arquitectura romana destaca por su pragmatismo, utilitarismo, monumentalidad colosal y dominio del espacio interior para una sociedad de masas. En el siglo I a. C., Marco Vitruvio Polión codificó en De architectura sus tres principios rectores: firmitas (solidez estructural), utilitas (funcionalidad práctica) y venustas (belleza decorativa). Culturalmente, Roma sintetizó dos herencias: la etrusca (arco de medio punto, bóveda, templo sobre podio elevado con escalinata frontal y orden toscano) y la helenística (órdenes clásicos y revestimientos marmóreos)."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: revolución constructiva, materiales, sistemas abovedados y órdenes (1,00 punto)",
      subsections: [
        {
          title: "1. El opus caementicium y los aparejos murales",
          text: "La gran revolución técnica romana fue el opus caementicium u hormigón romano, compuesto por cal, arena volcánica (puzolana), agua y cascotes de piedra o ladrillo (caementa) vertidos en encofrados de madera hasta fraguar como roca monolítica. Este núcleo económico y rapidísimo de ejecutar se revestía mediante diversos aparejos exteriores: opus quadratum (sillares escuadrados), opus incertum (mampostería irregular), opus reticulatum (piezas piramidales en retícula diagonal) y opus testaceum (ladrillo cocido en serie), frecuentemente ennoblecidos con estuco o chapados de mármol polícromo."
        },
        {
          title: "2. Sistema abovedado: arco, bóveda y cúpula",
          text: "El hormigón y el ladrillo permitieron superar la rigidez arquitrabada griega y crear espacios interiores monumentales y diáfanos. El arco de medio punto dio origen a la bóveda de cañón continua (a menudo reforzada con arcos fajones) y a la bóveda de arista (intersección perpendicular de dos bóvedas de cañón que concentra empujes en cuatro pilares). Su cima absoluta es la cúpula semiesférica del Panteón de Roma (118–125 d. C.), de 43,30 m de diámetro, aligerada mediante gradación de áridos (hasta piedra pómez en la coronación), casetones decrecientes y un óculo cenital abierto de 9 metros."
        },
        {
          title: "3. Reinterpretación de los órdenes clásicos y creación de órdenes propios",
          text: "Roma conservó los órdenes griegos pero subordinándolos con función ornamental adosada al muro estructural abovedado (fachada pantalla), aplicando la superposición de órdenes en altura (toscano en la base, jónico en el segundo cuerpo y corintio o pilastras en la cúspide, como en el Coliseo). Además, incorporó dos órdenes propios: el toscano (variante etrusca sobria con basa y fuste liso) y el compuesto (que combina las volutas jónicas con las hojas de acanto corintias)."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: urbanismo ortogonal, tipologías edilicias y obras maestras (0,50 puntos)",
      subsections: [
        {
          title: "1. Urbanismo ortogonal y foro",
          text: "Las ciudades romanas de nueva planta siguieron el trazado regular en cuadrícula del campamento militar (castrum), articulado en torno a dos vías principales perpendiculares: el cardo maximus (norte-sur) y el decumanus maximus (este-oeste). En su intersección se abría el foro, plaza porticada que concentraba la vida política, religiosa, judicial y comercial (Foro Romano y Foros Imperiales de Augusto y Trajano)."
        },
        {
          title: "2. Arquitectura religiosa y civil",
          text: "El templo romano fusiona tradición etrusca y griega: alto podio con única escalinata frontal, profunda pronaos y cella pseudoperíptera (Maison Carrée de Nîmes), junto a templos circulares (Vesta, Panteón). La basílica —edificio longitudinal de tres o cinco naves con ábside— albergaba tribunales y transacciones comerciales (Basílica de Majencio) y serviría de matriz al templo paleocristiano."
        },
        {
          title: "3. Edificios de espectáculos y ocio colectivo",
          text: "El teatro romano se construye exento sobre galerías abovedadas (sin depender de una ladera), con cávea y orchestra semicirculares y monumental scaenae frons columnada (Teatro de Cartagena, Teatro de Mérida, Teatro Marcelo). El anfiteatro —creación romana de planta elíptica fruto de unir dos teatros— acogía combates de gladiadores y cacerías; culmina en el Coliseo o Anfiteatro Flavio (70–80 d. C.), con hipogeo subterráneo, vomitorios de evacuación y velario. Completan el ocio urbano el circo (Circo Máximo) y las termas públicas con circuito de caldarium, tepidarium y frigidarium calefactado por hipocausto (Termas de Caracalla)."
        },
        {
          title: "4. Monumentos conmemorativos, ingeniería y arquitectura doméstica",
          text: "La propaganda militar originó los arcos de triunfo de uno o tres vanos (Tito, Septimio Severo, Constantino) y las columnas historiadas (Columna de Trajano, Apolodoro de Damasco, 113 d. C.). La ingeniería civil vertebró el Imperio con calzadas (Vía Apia), puentes (Alcántara) y acueductos (Acueducto de Segovia, Pont du Gard). En vivienda conviven la domus aristocrática (atrio con impluvium y peristilo), las insulae plurifamiliares de alquiler y las villae rurales (Villa Adriana)."
        }
      ],
      conclusion: "El sistema constructivo abovedado, la organización urbana y el repertorio tipológico romanos constituyen el cimiento directo del Románico, el Renacimiento, el Neoclasicismo y la ingeniería pública occidental."
    },
    examChecklist: [
      "Contrastar el pragmatismo y propaganda estatal romana frente al idealismo griego, citando a Vitruvio (firmitas, utilitas, venustas).",
      "Explicar el opus caementicium, los aparejos, el arco de medio punto, bóvedas de cañón y arista, cúpula y superposición de órdenes.",
      "Describir el plano ortogonal romano (castrum, cardo, decumanus, foro).",
      "Recorrer las tipologías clave citando ejemplos del canon PAU: Teatro de Cartagena, Coliseo, Panteón, Columna de Trajano y Acueducto de Segovia."
    ]
  },
  {
    id: "tema3",
    code: "Tema PAU 3",
    official: true,
    title: "La arquitectura románica: el monasterio y la iglesia",
    chronology: "Siglos XI – XII",
    periodId: "romanico",
    examPrompt: "A partir de la imagen propuesta (San Clemente de Tahüll), desarrolla el contexto histórico y espiritual del Románico, sus soluciones constructivas en piedra y sus dos grandes tipologías: la iglesia de peregrinación y el monasterio.",
    linkedWorkIds: ["san_clemente_tahull"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto feudal, Cluny y espiritualidad románica (1,50 puntos)",
      paragraphs: [
        "La arquitectura románica florece en Europa occidental entre mediados del siglo XI y principios del siglo XIII, constituyendo el primer estilo internacional y unitario de la Cristiandad medieval. Su desarrollo coincide con la consolidación del sistema feudal (dividido en bellatores, oratores y laboratores), la superación de los temores del año mil, el fin de las segundas invasiones, el crecimiento agrario y demográfico y la Reforma Gregoriana, que unificó la liturgia romana frente a los ritos locales como el hispano-mozárabe.",
        "El gran agente unificador fue la Orden Benedictina desde la abadía borgoñona de Cluny, cuya red de prioratos impulsó las rutas de peregrinación hacia Roma, Jerusalén y, especialmente, el Camino de Santiago, por donde circularon peregrinos, reliquias y cuadrillas itinerantes de maestros canteros. Simbólicamente, el templo románico encarna la Fortaleza de Dios (Civitas Dei) y la Jerusalén Celeste frente a un mundo pecador: su aspecto es recio y defensivo, y se orienta estrictamente con la cabecera hacia el Este (donde nace el sol, símbolo de Cristo resucitado o Sol Salutis) y la fachada principal hacia Occidente."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: materiales, muro macizo, abovedamiento pétreo y soportes (1,00 punto)",
      subsections: [
        {
          title: "1. Materiales, sillares y predominio del macizo sobre el vano",
          text: "El reto decisivo del Románico fue sustituir las techumbres de madera —vulnerables al fuego y deficientes acústicamente para el canto gregoriano— por bóvedas integrales de piedra. Se utilizó sillería regular escuadrada (opus quadratum) con marcas de cantero. Los enormes empujes laterales de las bóvedas impusieron muros sumamente gruesos y pocos vanos —estrechas saeteras abocinadas—, generando la característica penumbra románica que favorece el silencio, el recogimiento y el temor reverencial."
        },
        {
          title: "2. Sistema abovedado: arco de medio punto, bóveda de cañón y bóveda de arista",
          text: "El arco de medio punto rige toda la estructura. La nave central se cubre con bóveda de cañón continua reforzada transversalmente por arcos fajones que dividen la nave en tramos y descargan los empujes sobre los soportes. Las naves laterales emplean bóvedas de arista para contrarrestar lateralmente los empujes de la nave mayor y transmitirlos a los muros exteriores."
        },
        {
          title: "3. Soportes interiores, contrarresto exterior y crucero",
          text: "En el interior se impone el pilar cruciforme o compuesto (núcleo cuadrado con semicolumnas adosadas para recoger arcos fajones y arcos formeros longitudinales), coronado por capiteles historiados o vegetales. Al exterior, gruesos contrafuertes adosados al muro coinciden con los arcos fajones interiores; las cornisas se decoran con canecillos esculpidos y, en el primer románico lombardo, con arquillos ciegos y bandas lombardas. Sobre el crucero suele alzarse un cimborrio octogonal sobre trompas o pechinas para iluminar el altar mayor."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: la iglesia de peregrinación, el monasterio y obras maestras (0,50 puntos)",
      subsections: [
        {
          title: "1. La iglesia de peregrinación",
          text: "Concebida para acoger grandes flujos de fieles sin interrumpir el culto monástico o canónico, fija el modelo canónico de planta de cruz latina de tres o cinco naves con transepto muy desarrollado, girola o deambulatorio semicircular rodeando el altar mayor con capillas radiales (absidiolos) para venerar reliquias, y tribuna superior sobre las naves laterales con doble función (alojar peregrinos y contrarrestar los empujes de la nave central), junto a portadas abocinadas esculpidas. Sus cinco basílicas hermanas son Conques, Limoges, Tours, Toulouse y su cumbre, la Catedral de Santiago de Compostela (iniciada en 1075, coronada por el Pórtico de la Gloria del Maestro Mateo en 1188)."
        },
        {
          title: "2. El monasterio románico: microcosmos autosuficiente",
          text: "Ordenado bajo la regla benedictina ora et labora, el monasterio se articula en torno al claustro —patio cuadrangular porticado con arquerías sobre columnas dobles de capiteles esculpidos—. A su alrededor se disponen la iglesia abacial al norte, la sala capitular en el ala oriental, el refectorio y cocina al sur, y el calefactorio, dormitorio, scriptorium, biblioteca, botica y hospedería completando la ciudad monástica."
        },
        {
          title: "3. Principales conjuntos peninsulares",
          text: "España reúne un patrimonio románico excepcional: el primer románico lombardo catalán con campanarios exentos y ábsides con bandas lombardas (San Clemente de Tahüll en el valle de Boí, San Vicente de Cardona, Santa María de Ripoll) y el Románico Pleno del Camino de Santiago: Catedral de Jaca (taqueado jaqués), San Martín de Frómista (pureza arquitectónica canónica), San Isidoro de León (con su Panteón de los Reyes) y el claustro del Monasterio de Santo Domingo de Silos."
        }
      ],
      conclusion: "El Románico codificó la planta de cruz latina y la lógica estática del abovedamiento en piedra, preparando el camino estructural que el Gótico estilizaría y abriría a la luz en el siglo XIII."
    },
    examChecklist: [
      "Vincular el estilo al feudalismo, Cluny, la Reforma Gregoriana, las peregrinaciones y el simbolismo de la Civitas Dei.",
      "Explicar por qué domina el muro grueso y la penumbra: cobertura integral en bóveda de cañón con arcos fajones y bóvedas de arista.",
      "Detallar el pilar compuesto, los arcos formeros, los contrafuertes exteriores y el cimborrio sobre trompas o pechinas.",
      "Explicar las partes exactas de la iglesia de peregrinación (girola, absidiolos, tribuna) y del monasterio (claustro y dependencias).",
      "Citar San Clemente de Tahüll, Santiago de Compostela, Frómista, Jaca, San Isidoro de León y Santo Domingo de Silos."
    ]
  },
  {
    id: "tema4",
    code: "Tema PAU 4",
    official: true,
    title: "La catedral gótica",
    chronology: "Siglos XII – XV",
    periodId: "gotico",
    examPrompt: "A partir de la imagen propuesta (Catedral de Amiens), desarrolla el nacimiento urbano y la teología de la luz del Gótico, su revolución estructural, la articulación de planta y fachada y su evolución europea y española.",
    linkedWorkIds: ["catedral_amiens", "puerta_sarmental"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: renacimiento urbano, escolástica y teología de la luz (1,50 puntos)",
      paragraphs: [
        "El arte gótico nace a mediados del siglo XII en la Île-de-France (en torno a París) y se difunde por Europa hasta principios del siglo XVI. Frente al mundo rural y monástico del Románico, el Gótico es el espejo del renacimiento urbano bajomedieval: resurgen las ciudades (burgos), se reactiva el comercio, emerge una burguesía mercantil y artesanal organizada en gremios, se refuerzan las monarquías centralizadoras y nacen las primeras Universidades (París, Bolonia, Oxford, Salamanca). La catedral se convierte en la sede del obispo y en emblema del orgullo cívico, financiada conjuntamente por la corona, el cabildo, la nobleza y los gremios.",
        "En el plano intelectual, la filosofía escolástica (Santo Tomás de Aquino) busca conciliar fe y razón, hallando en la catedral el equivalente arquitectónico de las Summae Theologiae: un organismo lógico y transparente donde cada pieza cumple una función estática legible. El impulso estético decisivo fue la teología de la luz formulada por el abad Suger al reconstruir el coro de Saint-Denis (1140–1144) a partir de San Agustín y el Pseudo Dionisio Areopagita («Dios es Luz», Lux est Deus). La luz coloreada que atraviesa las vidrieras transfigura la materia y conduce el alma de modo anagógico hacia lo divino (claritas)."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: revolución estructural y desmaterialización del muro (1,00 punto)",
      subsections: [
        {
          title: "1. Arco apuntado y bóveda de crucería",
          text: "El sistema gótico disocia el esqueleto pétreo portante de los muros de cerramiento. El arco apuntado u ojival dirige los empujes más verticalmente que el de medio punto, logrando mayores alturas y adaptándose a tramos desiguales. La bóveda de crucería se basa en nervios diagonales de piedra que se cruzan en una clave central y sostienen una plementería ligera, concentrando los pesos en cuatro apoyos puntuales (evolucionando de la crucería cuatripartita y sexpartita a las bóvedas de terceletes y estrelladas)."
        },
        {
          title: "2. Sistema aéreo de contrarresto exterior: arbotantes, contrafuertes y pináculos",
          text: "Los empujes oblicuos de las elevadas bóvedas centrales se recogen al exterior mediante arbotantes (arcos rampantes que salvan las naves laterales y canalizan el agua hacia las gárgolas) y se transmiten a gruesos contrafuertes exentos. Estos estribos se coronan con estilizados pináculos cuyo peso muerto vertical desvía hacia el suelo la resultante de las fuerzas laterales estabilizando el conjunto."
        },
        {
          title: "3. Desmaterialización del muro, vidrieras y alzado interior tripartito",
          text: "Liberado de su función sustentante, el muro desaparece sustituido por amplios ventanales con tracería pétrea y vidrieras polícromas emplomadas (azul cobalto, rojo rubí, amarillo plata). El alzado interior se estructura en tres niveles ascendentes: arcadas apuntadas sobre pilares fasciculados (núcleo rodeado de baquetones que prolongan visualmente los nervios de las bóvedas), galería estrecha del triforio calado y grandioso claristorio superior inundado de luz."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: planta, fachada armónica y evolución europea y peninsular (0,50 puntos)",
      subsections: [
        {
          title: "1. Planta y fachada armónica en «H»",
          text: "La planta de cruz latina (tres o cinco naves) acorta los brazos del transepto para integrar el espacio y engrandece la cabecera poligonal con girola simple o doble y capillas radiales. La fachada occidental en forma de «H» se flanquea por dos torres campanario rematadas en agujas caladas y presenta tres pisos: triple portada abocinada con tímpanos, parteluz, arquivoltas y gabletes agudos; galería de reyes; y gran rosetón central de tracería radiante."
        },
        {
          title: "2. Francia: Gótico inicial, clásico y radiante",
          text: "Tras Saint-Denis y Notre-Dame de París, el Gótico Clásico francés culmina en Chartres (vidrieras excepcionales), Reims (catedral de coronación) y Amiens (42 metros de altura en su bóveda central, paradigma de perfección técnica y escultórica), derivando hacia el Gótico Radiante en la Sainte-Chapelle de París, auténtico relicario de vidrio puro."
        },
        {
          title: "3. El Gótico en España: Castilla, Corona de Aragón y Gótico Tardío",
          text: "En la Castilla del siglo XIII (Fernando III el Santo) se asimila el modelo francés en tres obras maestras: Catedral de Burgos (1221, Puerta del Sarmental de filiación amiensina, cimborrio y agujas posteriores de Juan de Colonia), Catedral de Toledo (cinco naves y doble girola) y Catedral de León (maestro Enrique, hacia 1255, cumbre de la desmaterialización lumínica con 1.800 m² de vidrieras). En la Corona de Aragón (siglo XIV) triunfa el Gótico Mediterráneo, horizontal, austero y de espacios unitarios tipo salón con contrafuertes embutidos entre capillas (Santa María del Mar de Barcelona, Catedral de Palma de Mallorca y Lonja de la Seda de Valencia). En el siglo XV–XVI florecen el Gótico Flamígero e Isabelino (San Juan de los Reyes de Toledo de Juan Guas) y las catedrales de Sevilla, Salamanca y Segovia."
        }
      ],
      conclusion: "Cumbre de la ingeniería en piedra antes de la arquitectura del hierro, la catedral gótica sintetiza razón escolástica, orgullo ciudadano y trascendencia lumínica."
    },
    examChecklist: [
      "Contextualizar en el auge urbano, la burguesía, los gremios, las universidades, la escolástica y la teología de la luz del abad Suger.",
      "Explicar con rigor mecánico el arco apuntado, la bóveda de crucería, el pilar fasciculado, el arbotante, el contrafuerte y el pináculo.",
      "Describir el alzado tripartito (arcadas, triforio, claristorio), la planta de cabecera monumental y la fachada en «H» con rosetón y gabletes.",
      "Diferenciar el Gótico Clásico francés (Amiens, Chartres, Reims), el castellano (Burgos, Toledo, León) y el mediterráneo (Santa María del Mar)."
    ]
  },
  {
    id: "tema5",
    code: "Tema PAU 5",
    official: true,
    title: "Miguel Ángel, Rafael y Leonardo: mecenazgo y pintura",
    chronology: "Siglo XVI (Cinquecento · Alto Renacimiento y Manierismo)",
    periodId: "cinquecento",
    examPrompt: "A partir de la imagen propuesta (El Juicio Final de Miguel Ángel), analiza el papel del mecenazgo en el Cinquecento italiano y la aportación pictórica de Leonardo da Vinci, Rafael Sanzio y Miguel Ángel Buonarroti.",
    linkedWorkIds: ["juicio_final", "ultima_cena", "escuela_atenas", "david_miguel_angel"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto del Cinquecento y función política del mecenazgo (1,50 puntos)",
      paragraphs: [
        "El Cinquecento italiano inaugura la plena madurez del clasicismo —el Alto Renacimiento (h. 1500–1520)— bajo la hegemonía creativa de tres genios: Leonardo da Vinci, Rafael Sanzio y Miguel Ángel Buonarroti. A diferencia del Quattrocento florentino, el centro artístico se traslada ahora a la Roma papal, donde pontífices como Julio II (1503–1513) y León X (1513–1521) emprenden un ambicioso programa de renovación urbana y artística para reafirmar el doble poder espiritual y temporal del papado, asimilando deliberadamente la gloria de la Roma imperial antigua (exhibiendo hallazgos como el Laocoonte y el Apolo de Belvedere en el Vaticano) a la Iglesia cristiana.",
        "El mecenazgo operó como instrumento estratégico de legitimación política, prestigio dinástico y propaganda ideológica: en Florencia, los Médici (Lorenzo el Magnífico y sus descendientes papas León X y Clemente VII) integraron a jóvenes artistas en su círculo neoplatónico; en Milán, Ludovico Sforza «el Moro» acogió a Leonardo y Bramante; en Francia, Francisco I protegió a Leonardo en sus últimos años; y en Roma, Julio II reunió simultáneamente a Bramante en la nueva basílica de San Pedro, a Rafael en las Estancias Vaticanas y a Miguel Ángel en la bóveda de la Capilla Sixtina. Tras la muerte de Rafael (1520), la Reforma luterana y el Saqueo de Roma (1527), la quiebra del optimismo humanista abrió paso al Manierismo."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: lenguaje pictórico y rasgos técnicos de los tres grandes maestros (1,00 punto)",
      subsections: [
        {
          title: "1. Leonardo da Vinci (1452–1519): ciencia, sfumato y perspectiva aérea",
          text: "Formado en Florencia con Andrea del Verrocchio, encarnó el ideal del hombre universal que une arte, observación empírica, anatomía (disecciones) y teoría (Tratado de pintura), dignificando la pintura como ciencia intelectual. Superó la rigidez geométrica del Quattrocento mediante tres innovaciones decisivas: la perspectiva aérea (incorporación del aire y la atmósfera interpuesta que difumina contornos y azulea las lejanías), el sfumato (suave transición entre luz y sombra mediante veladuras que elimina perfiles cortantes y ahonda la psicología del rostro) y la composición piramidal que cohesiona psicológicamente a las figuras."
        },
        {
          title: "2. Rafael Sanzio (1483–1520): síntesis armónica, gracia y unidad espacial",
          text: "Formado en Urbino con Perugino y enriquecido en Florencia por el estudio de Leonardo y Miguel Ángel, Rafael representa la síntesis perfecta del Alto Renacimiento: combina la claridad compositiva del siglo XV con el sfumato leonardesco y el aplomo monumental miguelangelesco. Sus composiciones buscan equilibrio sereno, armonía cromática, gracia expresiva y fusión impecable entre figuras humanas y arquitecturas clásicas; al final de su breve vida, la presión histórica y el influjo de Miguel Ángel intensificaron el dramatismo lumínico y la tensión compositiva hacia el umbral del Manierismo."
        },
        {
          title: "3. Miguel Ángel Buonarroti (1475–1564): volumen escultórico, color vibrante y terribilità",
          text: "Formado con Ghirlandaio y en el jardín neoplatónico de los Médici, Miguel Ángel trasladó su concepción escultórica a la pintura al buen fresco (ejecutada por jornadas sobre cartones previos). Su lenguaje prioriza la anatomía hercúlea, las torsiones dinámicas, los escorzos audaces y la terribilità (fuerza expresiva sobrecogedora). Como demostró la restauración de la Capilla Sixtina, empleó además un colorido vivo, luminoso y fuertemente contrastado (verdes, violetas, amarillos y ocres). Su evolución personal desde el neoplatonismo hacia una espiritualidad trágica y reformista cristalizó en la ruptura manierista del espacio clásico."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: obras maestras y evolución hacia el Manierismo (0,50 puntos)",
      subsections: [
        {
          title: "1. Obras clave de Leonardo da Vinci",
          text: "En Milán, para la Cofradía de la Inmaculada Concepción, pintó La Virgen de las rocas (1483–1486, Louvre), con composición piramidal y luz velada en gruta; y por encargo de Ludovico Sforza realizó La última cena (1495–1498, Santa Maria delle Grazie), donde la perspectiva lineal convergente en Cristo se une al análisis psicológico de las emociones de los apóstoles (afectada por su experimentación técnica fuera del buen fresco). En Florencia culminó La Gioconda (h. 1503–1506, Louvre), paradigma absoluto del sfumato y el retrato psicológico fundido con el paisaje, junto a Santa Ana, la Virgen y el Niño y el proyecto inconcluso de La batalla de Anghiari."
        },
        {
          title: "2. Obras clave de Rafael Sanzio",
          text: "Tras sus años umbros y florentinos (Los desposorios de la Virgen, Madonna Granduca, retrato de Magdalena Doni), Julio II le encomendó las Estancias Vaticanas (1508–1520). En la Stanza della Segnatura pintó La escuela de Atenas (1509–1511) —armonía entre filosofía clásica y fe en un grandioso marco bramantesco— y La disputa del Sacramento; en la Stanza d'Eliodoro aumentó la tensión y el claroscuro (La liberación de San Pedro). Destacó asimismo como retratista (Julio II, Baldassarre Castiglione, Cardenal del Prado) y anunció el Manierismo en La Transfiguración (1517–1520)."
        },
        {
          title: "3. Obras clave de Miguel Ángel Buonarroti",
          text: "Tras el Tondo Doni (h. 1504) y el cartón de La batalla de Cascina, Julio II le encargó la bóveda de la Capilla Sixtina (1508–1512): un gigantesco entramado arquitectónico fingido que enmarca nueve escenas del Génesis (como La creación de Adán) rodeadas por profetas, sibilas e ignudi de inspiración clásica. Años después, Clemente VII y Paulo III le encomendaron El Juicio Final (1536–1541) en el muro del altar: un torbellino anticlásico y dramático sin arquitectura ni perspectiva tradicional presidido por Cristo Juez, cuya desnudez motivó polémica tras Trento (llevando a Daniele da Volterra a añadir paños de pureza). Sus últimos frescos de la Capilla Paulina ahondan en el misticismo manierista."
        }
      ],
      conclusion: "Leonardo, Rafael y Miguel Ángel elevaron definitivamente el estatus intelectual del pintor y fijaron las tres vías maestras —observación atmosférica, ideal clásico y expresividad anatómica— sobre las que pivotaría toda la pintura europea posterior."
    },
    examChecklist: [
      "Explicar el traslado del foco de Florencia a Roma y el mecenazgo propagandístico de Julio II, León X, Clemente VII, Paulo III, Médici y Sforza.",
      "Contrastar los tres lenguajes pictóricos: sfumato y perspectiva aérea (Leonardo), síntesis armónica (Rafael) y volumen escultórico + terribilità (Miguel Ángel).",
      "Analizar con precisión La última cena, La Gioconda, La escuela de Atenas, la bóveda de la Sixtina y El Juicio Final.",
      "Explicar la ruptura del equilibrio del Alto Renacimiento hacia el Manierismo tras 1520–1527 y la polémica tridentina de El Juicio Final."
    ]
  },
  {
    id: "tema6",
    code: "Tema PAU 6",
    official: true,
    title: "El espacio arquitectónico y el urbanismo en el Barroco",
    chronology: "Siglo XVII – primera mitad del siglo XVIII",
    periodId: "barroco",
    examPrompt: "A partir de la imagen propuesta (Imafronte de la Catedral de Murcia, San Carlo alle Quattro Fontane o Plaza de San Pedro del Vaticano), analiza la concepción espacial, el urbanismo y los grandes focos arquitectónicos del Barroco romano, español y murciano.",
    linkedWorkIds: ["imafronte_murcia", "san_carlo_quattro_fontane", "plaza_san_pedro", "extasis_santa_teresa"],
    partA: {
      heading: "a) Identificación y relación de conocimientos: contexto contrarreformista, poder absoluto y theatrum sacrum (1,50 puntos)",
      paragraphs: [
        "La arquitectura y el urbanismo del Barroco (siglo XVII y primera mitad del XVIII) nacen en Roma al servicio de los grandes poderes de la época: la Iglesia católica de la Contrarreforma tras el Concilio de Trento, las monarquías absolutas europeas y, con rasgos más sobrios en el norte, la burguesía protestante. En el mundo católico y cortesano, el arte abandona el equilibrio racional e intelectual del Renacimiento para apelar directamente a los sentidos, la emoción y la persuasión propagandística.",
        "El edificio deja de concebirse como un volumen autónomo y estático para integrarse en la ciudad como un theatrum sacrum (teatro sagrado) y un gran escenario urbano en el que arquitectura, escultura, pintura y luz se funden en una unidad total (bel composto). El espacio barroco busca el dinamismo, la sorpresa visual, el ilusionismo perspectivo y la sensación de apertura hacia el infinito."
      ]
    },
    partB: {
      heading: "b) Claridad expositiva: lenguaje arquitectónico anticlásico y planificación urbanística (1,00 punto)",
      subsections: [
        {
          title: "1. Rasgos constructivos y lenguaje espacial dinámico",
          text: "El Barroco conserva el repertorio clásico pero lo manipula con absoluta libertad anticlásica: predominan las líneas curvas, los muros alabeados u ondulantes (cóncavo-convexos) y las plantas dinámicas centralizadas o mixtilíneas (elípticas, ovales, octogonales o estrelladas). Se generalizan el orden colosal o gigante, las columnas salomónicas de fuste helicoidal, los estípites, los frontones curvos o partidos y los entablamentos quebrados que proyectan fuertes contrastes de luz y sombra. La combinación de mármoles polícromos, bronce dorado, ladrillo y estuco disuelve los límites rígidos del espacio."
        },
        {
          title: "2. La ciudad-capital y el urbanismo barroco",
          text: "El Barroco inaugura la planificación urbanística moderna. En Roma, el plan regulador del papa Sixto V (1585–1590) ejecutado por Domenico Fontana trazó grandes arterias rectilíneas (como la Strada Felice) para enlazar las siete basílicas de peregrinación, rematadas por plazas y obeliscos egipcios como hitos perspectivos del triunfo cristiano. Se distinguen intervenciones de integración general (eje y plaza de San Pedro) y de integración puntual (Piazza Navona regularizando el circo de Domiciano con Santa Agnese de Borromini y la Fuente de los Cuatro Ríos de Bernini, Piazza del Popolo y Piazza di Spagna). En Francia, el urbanismo cortesano absolutista culmina en Versalles, donde André Le Nôtre prolonga los ejes del palacio sobre jardines geométricos hacia el infinito."
        }
      ]
    },
    partC: {
      heading: "c) Habilidad en el desarrollo y síntesis: Bernini, Borromini, el Barroco español y el Imafronte de Murcia (0,50 puntos)",
      subsections: [
        {
          title: "1. Gian Lorenzo Bernini (1598–1680): grandiosidad clasicista y escenografía",
          text: "Protegido por Urbano VIII, Inocencio X y Alejandro VII, encarna el «artista total» y la vertiente clasicista y solemne del Barroco romano. Sus hitos arquitectónicos y urbanos son el Baldaquino de San Pedro (1623–1634, cuatro gigantescas columnas salomónicas de bronce dorado sobre el sepulcro del apóstol), la Iglesia de San Andrés del Quirinal (planta elíptica transversal), la Scala Regia (perspectiva acelerada) y la Plaza y columnata de San Pedro del Vaticano (1656–1667): combinación magistral de una plaza recta trapezoidal que corrige la horizontalidad de la fachada de Maderno y una inmensa plaza oblicua elíptica abrazada por cuatro hileras de columnas toscanas coronadas por 140 santos, simbolizando los brazos abiertos de la Iglesia hacia la humanidad."
        },
        {
          title: "2. Francesco Borromini (1599–1667): audacia geométrica y anticlásica",
          text: "Al servicio de órdenes religiosas modestas y trabajando con materiales humildes (ladrillo y estuco blanco), modeló el muro como una escultura orgánica. En San Carlo alle Quattro Fontane (San Carlino, 1634–1667), encajada en un diminuto solar esquinero de Roma, diseñó una revolucionaria planta mixtilínea ondulante, una cúpula oval con casetones geométricos decrecientes que multiplican la ilusión de altura y una fachada sin un solo plano recto (ondulación cóncavo-convexo-cóncava coronada por un óvalo sostenido por ángeles). Prolongó esta audacia en Sant'Ivo alla Sapienza (planta estrellada y linterna helicoidal) y Santa Agnese en Piazza Navona."
        },
        {
          title: "3. El Barroco español y el Imafronte de la Catedral de Murcia",
          text: "En España, el urbanismo cristalizó en la Plaza Mayor cerrada y regularizada (Madrid de Juan Gómez de Mora, Salamanca de Alberto Churriguera), mientras la arquitectura transitó desde la sobriedad postherreriana hacia la riqueza ornamental de las portadas-retablo (los Churriguera, Pedro de Ribera, fachada del Obradoiro). En el foco murciano sobresale el Imafronte de la Catedral de Murcia (iniciado en 1736), proyectado por Jaime Bort Miliá con la asistencia estructural del ingeniero militar Sebastián Feringán. Concebido como un gran telón-retablo pétreo que sacraliza la plaza civil, combina un zócalo oscuro y planta ondulante en tres calles de columnas colosales con una espectacular exedra central cóncava en cuarto de cascarón que abraza la plaza (destacando el dinamismo borrominesco y los motivos ornamentales rococó). Su doble programa iconográfico exalta a la Virgen María y a la Diócesis de Cartagena (Cuatro Santos de Cartagena, reyes santos, Cruz de Caravaca y Santiago) junto a una lectura erudita que evoca las columnas del Templo de Salomón."
        }
      ],
      conclusion: "El Barroco transformó el edificio en espectáculo urbano envolvente y sentó las bases del urbanismo moderno de ejes, plazas y perspectivas focales que dominaría Europa hasta el siglo XIX."
    },
    examChecklist: [
      "Explicar el contexto contrarreformista y absolutista, el theatrum sacrum y la integración de las artes (bel composto).",
      "Enumerar rasgos anticlásicos: curvas y contracurvas, plantas elípticas, orden colosal, columna salomónica, estípites y frontones partidos.",
      "Explicar el urbanismo romano (Sixto V y Fontana, Piazza Navona, Plaza de San Pedro) y la Plaza Mayor española.",
      "Contrastar la vía clasicista de Bernini (Plaza de San Pedro, Baldaquino) con la experimental de Borromini (San Carlino).",
      "Analizar con precisión arquitectónica e iconográfica el Imafronte de la Catedral de Murcia (Jaime Bort, exedra cóncava, retablo urbano)."
    ]
  }
];
