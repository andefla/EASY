// Cada escena admite un montaje opcional. Las posiciones y el ancho se expresan
// como porcentajes del plano del producto. depth controla el orden de las capas.
// Ejemplo en un objeto de acción: art:{src:'assets/web/foto.webp',alt:'…',
// x:50,y:50,width:100,depth:3,angle:0,travel:30,mobile:{width:85,y:48}}
const pillars=[
 {name:'Escucha',props:['herramientas','flexometro'], scenes:[
 {item:'easydoro',title:'Escuchamos para entender. Entendemos para ayudar.',
 text:'En Tropicana conversaremos con los oyentes sobre lo que necesitan y los proyectos que sueñan con realizar. EasyDoro será la voz cercana que les dará consejos y soluciones para dar el siguiente paso.'},
 {item:'easydoro',title:'EasyDoro te escucha',
 text:'A través de preguntas, audios y conversaciones con los oyentes de Tropicana, conoceremos sus necesidades, dudas y proyectos para el hogar.'},
 {item:'taladro',title:'Las recomendaciones de EasyDoro',
 text:'En una sección semanal de Tropicana, EasyDoro compartirá contenidos animados y consejos prácticos inspirados en las necesidades de los oyentes.'},
 {item:'pintura',title:'De las conversaciones a las soluciones',
 text:'Cada mes revisaremos lo que nos cuentan los oyentes. Los temas que más les interesen nos guiarán para crear contenidos sobre las soluciones que ofrece EASY.'}
 ]},
 {name:'Ayuda',props:['brocha','muestrario'],scenes:[
 {item:'sillon',title:'Porque transformar un hogar también puede transformar una vida.',
 text:'Con Bésame y Tropicana conoceremos historias de familias que sueñan con renovar sus espacios y aún no han podido hacerlo. EASY y Bésame se unirán para transformar el hogar de una familia.'},
 {item:'planta',title:'Historias que merecen ser escuchadas',
 text:'Invitaremos a las personas a compartir su historia o a postular a una familia que necesite renovar algún espacio de su hogar.'},
 {item:'pintura',title:'Hagamos realidad el cambio',
 text:'Seleccionaremos una historia y, con el apoyo de EASY, transformaremos el espacio elegido con sus productos, materiales y soluciones.'},
 {item:'sillon',title:'Una transformación para compartir',
 text:'Contaremos la historia de la familia y mostraremos el antes, el durante y el después de la renovación. Queremos que las personas vean cómo EASY se involucra para ayudarlas a cumplir sus sueños.'}
 ]},
 {name:'Suma',campaign:'EASY cerca de ti',props:['planta','taladro'],scenes:[
 {item:'flexometro',title:'Porque cuando nos unimos, hacemos posibles más cosas.',
 text:'Llevaremos las voces y las audiencias de nuestras emisoras a las tiendas EASY. Con encuentros, actividades y contenidos en vivo crearemos espacios para compartir, aprender y encontrar inspiración.'},
 {item:'sillon',title:'EASY llega a tu ciudad',
 text:'EASY cerca de ti conectará las tiendas con las comunidades. Junto a las emisoras de PRISA Media, identificaremos las tiendas y zonas estratégicas para las activaciones locales.'},
 {item:'herramientas',title:'Las emisoras se toman EASY',
 text:'Transmitiremos en vivo desde las tiendas. Los talentos de las emisoras invitarán a las personas a vivir la experiencia EASY con concursos, recomendaciones y actividades.'},
 {item:'acabados',title:'Descubre todo lo que puedes hacer',
 text:'Durante las jornadas, los visitantes podrán recorrer las categorías de la tienda, conocer productos, descubrir soluciones y participar en experiencias relacionadas con sus proyectos.'},
 {item:'lampara',title:'La experiencia continúa en digital',
 text:'Compartiremos lo vivido en las tiendas con más personas a través de contenidos, transmisiones y publicaciones digitales.'}
 ]},
 {name:'Y celebra',props:['flexometro','pintura'],scenes:[
 {item:'sillon',title:'¡Todos somos expertos en algo!',
 text:'Hay expertos en renovar espacios, en encontrar soluciones y hasta en dirigir a su equipo desde el sofá. EASY y PRISA Media celebrarán esas pasiones con experiencias en las que todos podrán demostrar lo que saben.'},
 {item:'taladro',title:'El Mundo EASY',lead:'Demuestra qué tanto sabes.',
 text:'Junto a Radioacktiva, crearemos una tienda EASY virtual. Los participantes explorarán sus categorías, encontrarán productos y resolverán desafíos sobre el hogar mientras compiten por puntos, premios y beneficios.'},
 {item:'sillon',title:'El Experto del Partido',lead:'Porque todos llevamos un técnico por dentro.',
 text:'En los espacios deportivos de PRISA Media, los aficionados podrán hacer pronósticos, debatir y votar por los jugadores más destacados de cada encuentro. La dinámica específica se desarrollará con el equipo de deportes.'}
 ]}
]
