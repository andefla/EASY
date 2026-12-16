// Cada escena admite un montaje opcional. Las posiciones y el ancho se expresan
// como porcentajes del plano del producto. depth controla el orden de las capas.
// Ejemplo en un objeto de acción: art:{src:'assets/web/foto.webp',alt:'…',
// x:50,y:50,width:100,depth:3,angle:0,travel:30,mobile:{width:85,y:48}}
const pillars=[
 {name:'Escucha',props:['herramientas','flexometro'], scenes:[
 {item:'easydoro',title:'Escuchamos para entender. Entendemos para ayudar.',
 text:'En Tropicana hablaremos con los oyentes sobre sus necesidades y proyectos. EasyDoro les dará consejos y soluciones para dar el siguiente paso.'},
 {item:'easydoro',title:'EasyDoro te escucha',
 text:'Con preguntas, audios y conversaciones en Tropicana conoceremos las dudas y los proyectos de los oyentes para su hogar.'},
 {item:'taladro',title:'Las recomendaciones de EasyDoro',
 text:'En su sección semanal de Tropicana, EasyDoro compartirá contenidos animados y consejos prácticos inspirados en esas necesidades.'},
 {item:'pintura',title:'De las conversaciones a las soluciones',
 text:'Cada mes identificaremos los temas que más interesan a los oyentes y crearemos contenidos sobre las soluciones de EASY.'}
 ]},
 {name:'Ayuda',props:['brocha','muestrario'],scenes:[
 {item:'sillon',title:'Porque transformar un hogar también puede transformar una vida.',
 text:'Con Bésame y Tropicana conoceremos a familias que sueñan con renovar sus espacios y aún no han podido hacerlo. EASY y Bésame se unirán para transformar el hogar de una de ellas.'},
 {item:'planta',title:'Historias que merecen ser escuchadas',
 text:'Invitaremos a las personas a contar su historia o postular a una familia que necesite renovar un espacio de su hogar.'},
 {item:'pintura',title:'Hagamos realidad el cambio',
 text:'Elegiremos una historia y, con el apoyo de EASY, renovaremos el espacio elegido con sus productos, materiales y soluciones.'},
 {item:'sillon',title:'Una transformación para compartir',
 text:'Contaremos la historia de la familia antes, durante y después de la renovación para mostrar cómo EASY la acompaña a cumplir su sueño.'}
 ]},
 {name:'Suma',campaign:'EASY cerca de ti',props:['planta','taladro'],scenes:[
 {item:'flexometro',title:'Porque cuando nos unimos, hacemos posibles más cosas.',
 text:'Con EASY cerca de ti llevaremos las voces y audiencias de las emisoras a las tiendas. Los encuentros, las actividades y los contenidos en vivo serán una oportunidad para aprender y descubrir nuevos proyectos.'},
 {item:'sillon',title:'EASY llega a tu ciudad',
 text:'Con las emisoras de PRISA Media elegiremos tiendas y zonas estratégicas para conectar con las comunidades locales.'},
 {item:'herramientas',title:'Las emisoras se toman EASY',
 text:'Los talentos transmitirán en vivo desde las tiendas e invitarán al público a participar en concursos y actividades, además de compartir recomendaciones.'},
 {item:'acabados',title:'Descubre todo lo que puedes hacer',
 text:'Los visitantes recorrerán las categorías, conocerán productos y participarán en experiencias relacionadas con sus proyectos.'},
 {item:'lampara',title:'La experiencia continúa en digital',
 text:'Ampliaremos el alcance de cada jornada con contenidos, transmisiones y publicaciones digitales.'}
 ]},
 {name:'Y celebra',props:['flexometro','pintura'],scenes:[
 {item:'sillon',title:'¡Todos somos expertos en algo!',
 text:'Hay expertos en renovar espacios, en encontrar soluciones y hasta en dirigir a su equipo desde el sofá. EASY y PRISA Media celebrarán esas pasiones con experiencias para demostrar lo que sabemos.'},
 {item:'taladro',title:'El Mundo EASY',lead:'Demuestra qué tanto sabes.',
 text:'Con Radioacktiva crearemos una tienda EASY virtual. Los participantes explorarán categorías, buscarán productos y resolverán desafíos sobre el hogar para competir por puntos, premios y beneficios.'},
 {item:'sillon',title:'El Experto del Partido',lead:'Porque todos llevamos un técnico por dentro.',
 text:'En los espacios deportivos de PRISA Media, los aficionados podrán hacer pronósticos, debatir y votar por los jugadores destacados de cada partido. Definiremos la dinámica junto al equipo de deportes.'}
 ]}
]
