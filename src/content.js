// Las imágenes viven en assets/web. Cada plano admite width, x, y, depth,
// tilt y travel. mobile permite sustituir esos valores en vertical.
const pillars=[
 {name:'Escucha',label:'Excucha y<br>expertos',props:['herramientas','flexometro'],hero:{item:'easydoro',alt:'EasyDoro'},
 title:'Escuchamos para entender. Entendemos para ayudar.',
 text:'En Tropicana conoceremos las necesidades y proyectos de los oyentes. EasyDoro les ofrecerá consejos y soluciones para dar el siguiente paso.',
 actions:[
 ['EasyDoro te escucha','A través de conversaciones en Tropicana, conoceremos las dudas y proyectos de los oyentes para su hogar.'],
 ['Las recomendaciones de EasyDoro','Consejos prácticos y contenidos animados en su sección semanal, inspirados en las necesidades de los oyentes.'],
 ['De las conversaciones a las soluciones','Cada mes crearemos contenidos sobre las soluciones de EASY a partir de los temas que más interesan a las audiencias.']
 ]},
 {name:'Ayuda',props:['brocha'],hero:{item:'padre-hijo',alt:'Un padre y su hijo sonríen juntos',travel:4},
 title:'Porque transformar un hogar también puede transformar una vida.',
 text:'Con Bésame y Tropicana conoceremos a familias que sueñan con renovar su hogar y aún no han podido hacerlo. EASY y Bésame harán realidad el sueño de una de ellas.',
 actions:[
 ['Historias que merecen ser escuchadas','Invitaremos a las personas a contar su historia o postular a una familia que necesite renovar un espacio de su hogar.'],
 ['Hagamos realidad el cambio','Elegiremos una historia y transformaremos el espacio elegido con el apoyo, los productos y las soluciones de EASY.'],
 ['Una transformación para compartir','Acompañaremos a la familia y contaremos su historia antes, durante y después de la renovación.']
 ]},
 {name:'Suma',props:['flexometro'],hero:{item:'territorio',tilt:9,alt:'Mapa ilustrativo de zonas de influencia, sin ubicaciones reales'},
 title:'Conocemos el territorio. Activamos las oportunidades.',
 text:'A través de nuestra inteligencia de audiencias, identificamos la cercanía de las personas a las tiendas EASY, sus hábitos, afinidades e intereses, convirtiendo la data en oportunidades de comunicación y experiencias de marca.',
 actions:[
 ['Inteligencia que se convierte en acción','Identificamos zonas de influencia y oportunidades de tráfico para diseñar estrategias de comunicación radial, digital y presencial, adaptadas a las necesidades de cada tienda.'],
 ['EASY llega a tu ciudad','Activamos estratégicamente las tiendas EASY, potenciando su visibilidad, atrayendo nuevas audiencias y generando oportunidades de visita.'],
 ['Nuestras marcas se toman EASY','Con nuestros talentos, transmisiones y experiencias en punto de venta, conectamos con las comunidades antes, durante y después de cada activación.']
 ],method:['Mapear','Conocer','Activar','Aprender']},
 {name:'Y celebra',props:[],fan:{item:'soccer',alt:'Dos aficionados celebran juntos una jugada',travel:4},casa:null,
 title:'La pasión también nos hace expertos.',
 text:'El deporte será un territorio de HAGÁMOSLO EASY, conectando la pasión de los colombianos con oportunidades de escuchar, ayudar, sumar y celebrar junto a nuestras marcas deportivas.',
 actions:[
 ['El Jugador Experto','Celebramos el talento y la experiencia de quienes hacen la diferencia en la cancha durante partidos seleccionados de fútbol.'],
 ['La Casa Experta EASY','Un espacio donde nuestros talentos y expertos invitados crearán contenidos deportivos, integrando naturalmente los productos y soluciones de EASY.']
 ]}
]
