var NOMBRE = 'Juanis';
var FIRMA = 'Con todo mi amor';
var CUMPLE = 6;

var MUSICA = {
  menu: 'canciones/menu.mp3',
  volumen: 0.2
};
var SONIDOS = { volumen: 0.8 };

var CLAVE_FINAL = 'BDCMZWPFECRHMRPWKQCMNMD';

var DIAS = [

   {
    titulo: 'Misión 0: reclutamiento',
    musica: 'https://www.youtube.com/watch?v=2zIpAjl1Bq4',
    reto: { tipo: 'mision',
      carta: {
        membrete: {
          logo: '',
          entidad: 'Servicio Secreto del Polo Norte',
          departamento: 'Departamento de Misiones Especiales',
          referencia: 'EXPEDIENTE N.º 014 · CONFIDENCIAL'
        },
        saludo: 'Agente Muérdago:',
        lineas: [
          'Se le ha escogido para una misión especial.',
          'Este año la navidad está en peligro, desde el Polo Norte hemos detectado actividad inusual.',
          'Radares, cámaras e inteligencia apuntan a que se han robado el espíritu navideño y está guardado en una bóveda de alta seguridad.',
          'Varios de nuestros más altos rangos han sugerido su nombre para ser la cabeza de esta misión.',
          'Identificaron su capacidad para descubrir sorpresas secretas y su curiosidad investigativa como pieza clave de nuestra operación',
          'Cada día aparece un reto diferente, todos deben estar resueltos para navidad.',
          'Iremos reuniendo pistas que nos ayudarán a abrir la bóveda y recuperar el espíritu navideño, estas pistas tienen formas de bandera y nos dan una combinación única para la bóveda.',
          'Operaremos diariamente, pero si algún día no podemos cumplir la misión podremos completarla después, pero antes del 25/12/2026. Buena suerte, agente.',
        ],
        firma: 'Cuartel General del Polo Norte'
      },
      credencial: {
        nombre: 'Juana Valentina Cadena Casadiegos',
        apodo: 'Muérdago',
        numero: '2209',
        foto: 'fotos/credencial.jpg',
        mision: 'Salvar la navidad'
      }
    },

    bandera: {
      codigo: 'BANDERA{SERVICIO}',
      donde: 'carta',
      pista: 'OCITSORCA',
      tutorial: [
        '¡Tu primera misión, agente! La bandera está escondida en la carta.',
        'Cuando la tengas, toca "Abrir mi libreta" y escríbela ahí. Así se guardan todas tus banderas.'
      ]
    }
  },
   {
    titulo: '¿Cuánto me conoces?',
    musica: 'https://www.youtube.com/watch?v=OukQDrJ7QRQ',

    reto: { tipo: 'quiz', porRonda: 5, esperaMin: 60, preguntas: [
      { p: '¿Qué película vimos en nuestra primera cita?',  opciones: ['Godzilla vs. Kong', 'Kong vs. Godzilla', 'Godzilla y Kong', 'Godzilla 2'], correcta: 0 },
      { p: '¿Cómo se llama el estadio de mi equipo favorito?',  opciones: ['Stamford Bridge', 'Old Trafford', 'Wembley', 'Emirates Stadium'], correcta: 0 },
      { p: 'Fecha de nuestro primer beso',  opciones: ['21/08/2021', '05/09/2021', '14/08/2021', '23/09/2021'], correcta: 0 },
      { p: '¿Cuál es mi plato favorito de Crepes?',  opciones: ['Crepe de roastbeef', 'Sopa mexicana', 'Crepe de salmón ahumado', 'Crepe de pollo mexicano'], correcta: 0 },
      { p: '¿Cuál es mi localidad de Bogotá favorita?',  opciones: ['Teusaquillo', 'Chapinero', 'Fontibón', 'Usaquén'], correcta: 0 },
      { p: '¿Cómo se llama el entorno de mi tesis?',  opciones: ['RWARE', 'EPyMARL', 'MAPPO', 'MAA2C'], correcta: 0 },
      { p: '¿Cuánto saqué en el ICFES?',  opciones: ['415', '418', '409', '411'], correcta: 0 },
      { p: '¿En qué país NO he estado?',  opciones: ['Chile', 'Estados Unidos', 'Costa Rica', 'Panamá'], correcta: 0 },
      { p: '¿Cómo se llamaba mi primera mascota?',  opciones: ['Pipo', 'Lotico', 'Kyara', 'Tobias'], correcta: 0 },
      { p: '¿Cuántos primos tengo (maternos)?', opciones: ['8', '9', '7', '10'], correcta: 0 },
      { p: '¿Con qué dulce te pedí que fueramos novios?', opciones: ['Kinder Joy', 'Kinder Bueno', 'Gomitas', 'Ferrero'], correcta: 0 },
      { p: '¿12x7?', opciones: ['84', '76', '81', '69'], correcta: 0 },
      { p: '¿Cuál es la marca del carro que uso?', opciones: ['Geely', 'Chery', 'BYD', 'Deepal'], correcta: 0 },
      { p: '¿Cuál es mi película favorita?', opciones: ['Shrek 2', 'Shrek 3', 'Pulp Fiction', 'Django'], correcta: 0 },
      { p: '¿De qué color es la lámpara de mi cuarto?', opciones: ['Azul', 'Verde', 'Roja', 'Morada'], correcta: 0 }
    ] },
    premio: { tipo: 'raspa', premio: '¡Un alpilitro cuando nos veamos!', texto: 'Válido el fin de semana que tú elijas.' },
    bandera: { codigo: 'BANDERA{ADIVINASTE}', donde: 'premio' }
  },
   {
    titulo: 'Memoria de nosotros',
    musica: 'https://www.youtube.com/watch?v=zjpSX6fCPDc',
    reto: { tipo: 'memoria', fallos: 5, esperaMin: 60, imagenes: [] },
    premio: { tipo: 'foto', foto: 'fotos/3.jpeg', pie: 'Nuestro primer 3/12 juntos', texto: '5 años después y me emociona verte así de hermosa todos los días' },

    bandera: { codigo: 'BANDERA{INOLVIDABLE}', donde: 'foto', pista: '' }
  },
   {
    titulo: 'Adivina la frase',
    musica: 'https://www.youtube.com/watch?v=XZAGu6xwxNE',

    reto: { tipo: 'ahorcado', corazones: 5, esperaMin: 60, frases: [
      { frase: 'MOLUSCO', pista: 'Un apodo' },
      { frase: 'CHOCOLATINA', pista: 'Un apodo' },
      { frase: 'MARACUYA', pista: 'Un apodo' },
      { frase: 'METILENO', pista: 'Un apodo' },
      { frase: 'CAMBUCHE', pista: 'Un apodo' }
    ] },
    premio: { tipo: 'vale', vale: 'Una noche de películas', detalle: 'Tú eliges la peli; con cobijas y crispetas.', texto: 'Guárdalo bien y úsalo cuando quieras.' },
    bandera: { codigo: 'BANDERA{NETFLIX}', donde: 'premio' }
  },
   {
    titulo: 'Mensaje cifrado',
    musica: 'https://www.youtube.com/watch?v=WR8hx7u2xWw',

    reto: { tipo: 'cifrado', mensaje: 'MAÑANA ES UN DIA MUY ESPECIAL', clave: [22, 9, 20, 21], pista: '' },
    premio: { tipo: 'bola', texto: 'Mañana es un día muy especial… ¿ya adivinas por qué?' },
    bandera: { codigo: 'BANDERA{TEXTOCIFRADO}', donde: 'premio' }
  },
   {
    titulo: '¡Feliz cumpleaños!',
    musica: 'https://www.youtube.com/watch?v=-e1MUKFZNNE',
    reto: { tipo: 'pasos', intro: 'Hoy hay una búsqueda del tesoro. Cada pista te lleva a la siguiente.', pasos: [
      { pista: 'Pista 1: Busca <mark>debajo.</mark> ¿Qué dice la <mark>suerte</mark>?', respuesta: '23' },
      { pista: 'Pista 2:', imagen: 'ilustraciones/saturno.png', respuesta: 'verdes' },
      { pista: 'Pista 3: Tatsugiri - τ - Robert Parish - <a href="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTwr3h3RP-r1jtLYyrInK9bXh-zT7ggVG2hk6TMdsKXJ_X7-C1k" target="_blank" rel="noopener">reloj</a> - Jn 10:30', respuesta: 'resuelto' }
    ] },
    premio: { tipo: 'cumple', saludo: '¡Feliz cumpleaños, mi amor!',
      texto: 'Que Dios te llene de amor y bendiciones en este nuevo año. Ya puedes abrir tu regalo.' },
    bandera: { codigo: 'BANDERA{-CUMPLEAÑOS-}', donde: 'premio' }
  },
   {
    titulo: 'Rompecabezas',
    musica: 'https://www.youtube.com/watch?v=n4hKUwbHBc8',
    reto: { tipo: 'deslizante', imagen: 'fotos/7.jpg', tam: 5 },
    premio: { tipo: 'regalo', papel: 'p-baston', texto: 'Un heladito cuando salgamos.' },
    bandera: { codigo: 'BANDERA{PIEZAS}', donde: 'premio' }
  },

   {
    titulo: 'Prende las luces',
    musica: 'https://www.youtube.com/watch?v=QD0aSAe67CI',
    reto: { tipo: 'morse', palabra: 'DICIEMBRE', escondida: true },
    premio: { tipo: 'carta', texto: 'Tu camino y mi camino\nAhora serán el mismo\nAunque parece un imprevisto\nTiene todo de divino\n\nMientras más tuyo me siento\nY tú más te sientes mía\nEn esta y en la otra vida\nNos queremos aún más lento\n\nTe prometo mi amor\nQue estaremos para siempre\nViviendo juntos los diciembres\nY aprendiendo del creador' },
    bandera: { codigo: 'BANDERA{ON-OFF}', donde: 'titulo' }
  },
   {
    titulo: 'Sopa de letras',
    musica: 'https://www.youtube.com/watch?v=ieBvA3kMJB4',
    reto: { tipo: 'sopa', palabras: [
      {pista: 'Equipo del que eres hincha', buscar: 'millonarios'},
      {pista: 'Una canción de TQL', buscar: 'parasiempre'},
      {pista: 'Horas de frustración y trabajo en equipo', buscar: 'overcooked'},
      {pista: 'Nunca lo podemos terminar', buscar: 'nomiresarriba'},
      {pista: 'Nos salimos de la sala', buscar: 'juanadearco'},
      {pista: 'Siempre pierdo', buscar: 'piedrapapelotijera'},
      {pista: 'En vivo y juntos', buscar: 'morat'},
      {pista: 'Mi primer regalo de cumple', buscar: 'pie'},
      {pista: '6 meses', buscar: 'picnic'},
      {pista: 'Zoológico', buscar: 'jaimeduque'}
    ], tam: 20 },
    premio: { tipo: 'carta', saludo: 'Mi vida:', texto: 'Hoy solo quiero recordarte lo mucho que te admiro.\nEres increíble, aunque a veces no lo veas.' },
    bandera: { codigo: 'BANDERA{UBICAR}', donde: 'invisible' }
  },
   {
    titulo: 'Cuarto de escape',
    musica: 'https://www.youtube.com/watch?v=EloXaKNp2co',
    reto: { tipo: 'escape', hora: '2:45', pistaHora: 'Bajando del tercero a un cuarto' },
    premio: { tipo: 'foto', foto: 'fotos/10.jpeg', pie: 'Por más besos así', texto: 'Mi lugar es donde sea pero abrazándote.' },
    bandera: { codigo: 'BANDERA{RADIANTE}', donde: 'consola' }
  },
   {
    titulo: 'El candado',
    musica: 'https://www.youtube.com/watch?v=e9vSD4KLM0Y',
    reto: { tipo: 'candado', combinacion: '142123', pistas: ['Las pistas están en puertas ya abiertas (1, 5, 6)'] },
    premio: { tipo: 'vale', vale: 'Una invitación a almorzar', detalle: 'Toca en enero porque ando sin plata.' },
    bandera: { codigo: 'BANDERA{CLIC}', donde: 'premio' }
  },
   {
    titulo: 'Atrapa los regalos',
    musica: 'https://www.youtube.com/watch?v=jZamukwjmNk',
    reto: { tipo: 'atrapa', objetivo: 'azar', meta: 10, segundos: 30, velocidad: 2, frecuencia: 2.6, trampas: 0.35, escolta: 0.3, esperaMin: 60 },
    premio: { tipo: 'raspa', premio: '¡Una cita sorpresa!', texto: 'Ponte cómoda el sábado. Yo me encargo de todo lo demás.' },
    bandera: { codigo: 'BANDERA{manos-rapidas}', donde: 'titulo' }
  },
   {
    titulo: 'Nuestra historia',
    musica: '',
    reto: { tipo: 'ordena', instruccion: 'Ordena estos momentos de más antiguo a más reciente', items: ['Nos conocimos', 'Primera cita', 'Primer viaje', 'Primera Navidad juntos'] },
    premio: { tipo: 'bola', texto: 'Si pudiera guardar un momento en una bola de nieve, sería cualquiera contigo.' },
    bandera: { codigo: 'BANDERA{linea-del-tiempo}', donde: 'premio' }
  },
   {
    titulo: 'El laberinto',
    musica: '',
    reto: { tipo: 'laberinto', tam: 9 },
    premio: { tipo: 'regalo', papel: 'p-pino-lunares', texto: 'Tu regalo de hoy está escondido en la cocina. Pista: algo dulce.' },
    bandera: { codigo: 'BANDERA{salida-encontrada}', donde: 'consola' }
  },

   {
    titulo: 'Simón dice',
    musica: '',
    reto: { tipo: 'simon', rondas: 5 },
    premio: { tipo: 'cancion', cancion: 'Para bailar', artista: 'Tu artista favorito', audio: '', enlace: '', texto: 'Esta es para bailarla en la sala, tú y yo.' },
    bandera: { codigo: 'BANDERA{buena-memoria-de-luces}', donde: 'premio' }
  },
   {
    titulo: '¿Quién lo dijo?',
    musica: '',
    reto: { tipo: 'quiz', preguntas: [
      { p: '"Frase graciosa número 1"', opciones: ['Tú', 'Yo', 'Tu mamá'], correcta: 0 },
      { p: '"Frase graciosa número 2"', opciones: ['Tú', 'Yo', 'Un amigo'], correcta: 1 }
    ] },
    premio: { tipo: 'foto', foto: '', pie: 'Tú y yo', texto: 'Me encanta esta foto porque se nota lo felices que estábamos.' },
    bandera: { codigo: 'BANDERA{eso-lo-dijiste-tu}', donde: 'invisible' }
  },
   {
    titulo: 'Otro mensaje cifrado',
    musica: '',
    reto: { tipo: 'cifrado', mensaje: 'BUSCA EN EL LIBRO AZUL DE LA REPISA', desplazamiento: 11 },
    premio: { tipo: 'carta', saludo: 'Mi amor:', texto: 'Te quiero por tu risa, por tus abrazos, por cómo me cuidas…\nY por mil cosas más que no caben en esta hoja.' },
    bandera: { codigo: 'BANDERA{entre-paginas}', donde: 'mundo', pista: 'El mensaje cifrado te dice dónde está.' }
  },
   {
    titulo: 'Memoria navideña',
    musica: '',
    reto: { tipo: 'memoria', imagenes: [] },
    premio: { tipo: 'vale', vale: 'Un día sin quehaceres', detalle: 'Yo lavo, yo cocino, tú descansas.', texto: 'Sin fecha de vencimiento.' },
    bandera: { codigo: 'BANDERA{parejas}', donde: 'premio' }
  },
   {
    titulo: 'Adivina otra vez',
    musica: '',
    reto: { tipo: 'ahorcado', frase: 'CHOCOLATE CALIENTE', pista: 'Lo que tomamos cuando hace frío' },
    premio: { tipo: 'raspa', premio: '¡Chocolate caliente!', texto: 'Con malvaviscos, como te gusta.' },
    bandera: { codigo: 'BANDERA{con-malvaviscos}', donde: 'titulo' }
  },
   {
    titulo: 'Otro candado',
    musica: '',
    reto: { tipo: 'candado', combinacion: '2512', pistas: ['Piensa en el día más importante de diciembre…'] },
    premio: { tipo: 'bola', texto: 'Faltan pocos días… ¿lista para el final?' },
    bandera: { codigo: 'BANDERA{casi-navidad}', donde: 'mundo', pista: 'Mira dentro de la bota de Navidad.' }
  },
   {
    titulo: 'Rompecabezas difícil',
    musica: '',
    reto: { tipo: 'deslizante', imagen: '', tam: 4 },
    premio: { tipo: 'foto', foto: '', pie: 'Siempre tú', texto: 'Gracias por cada foto, cada viaje y cada día normal a tu lado.' },
    bandera: { codigo: 'BANDERA{paciencia}', donde: 'consola' }
  },

   {
    titulo: 'Las luces otra vez',
    musica: '',
    reto: { tipo: 'morse', palabra: 'TEQUIERO' },
    premio: { tipo: 'cancion', cancion: 'Navidad contigo', artista: 'Tu artista favorito', audio: '', enlace: '', texto: 'Ponla mientras decoramos el árbol.' },
    bandera: { codigo: 'BANDERA{te-quiero-en-morse}', donde: 'invisible' }
  },
   {
    titulo: 'La última búsqueda',
    musica: '',
    reto: { tipo: 'pasos', intro: 'Una última búsqueda antes de la bóveda.', pasos: [
      { pista: 'Donde dejamos las llaves al llegar…', respuesta: 'LLAVE' },
      { pista: 'En el bolsillo de tu abrigo favorito.', respuesta: 'ABRIGO' }
    ] },
    premio: { tipo: 'vale', vale: 'Un abrazo eterno', detalle: 'Válido para siempre, todas las veces que quieras.', texto: 'Este no se vence nunca.' },
    bandera: { codigo: 'BANDERA{ultima-pieza}', donde: 'mundo', pista: 'Está dentro de la caja de adornos de Navidad.' }
  },
   {
    titulo: '¡Feliz Navidad!',
    musica: '',
    reto: { tipo: 'boveda' },
    premio: { tipo: 'regalo', papel: 'p-dorado', final: true, texto: '¡Lo lograste! 24 puertas, 23 banderas y una bóveda.\nGracias por hacer de este diciembre el mejor. Te amo.' }
  }
];
