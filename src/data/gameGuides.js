/**
 * Guides shown under each game on /games/<slug>, keyed by slug.
 * They must describe the build deployed in public/play/<slug>, which can be older than
 * the game's source: review the guide whenever that build is replaced.
 */
export const GAME_GUIDES = {
  // Word Float v6: 6 worlds x 15 levels, 270 words per language
  'word-float': {
    es: {
      title: 'Cómo se juega a Word Float!',
      intro:
        'Floaty cuelga de un puñado de globos y hay una palabra escondida. Cada letra que fallas revienta un globo. Adivina la palabra antes de que se quede sin ninguno.',
      shots: ['El camino de Frutas, con un cofre en el nivel 10', 'Una partida', 'El modo de 2 jugadores'],
      sections: [
        {
          heading: 'Reglas básicas',
          list: [
            'Toca una letra en pantalla o usa el teclado de tu computador.',
            'Si la letra está en la palabra, aparece en todas sus posiciones.',
            'Si no está, pierdes un globo. Repetir una letra no te penaliza.',
            'Las tildes no importan: la A también descubre la Á. En español, la Ñ es una letra aparte.',
            'Ganas al completar la palabra. Pierdes cuando revienta el último globo.',
          ],
        },
        {
          heading: 'Mundos, niveles y estrellas',
          body: [
            'Hay seis mundos con 15 niveles cada uno. Frutas está abierto desde el principio y los demás se desbloquean con las estrellas que sumes: Animales con 10, Comida con 20, Países con 30, Deportes con 40 y Profesiones con 50.',
            'Ganas tres estrellas si fallas una vez como máximo, dos si fallas dos o tres veces, y una si fallas más. Puedes repetir un nivel para mejorar: siempre se guarda tu mejor resultado.',
            'Las palabras se alargan a medida que avanzas. Tienen de 3 a 5 letras en los niveles 1 a 5, de 5 a 7 en los niveles 6 a 10, y 7 o más en los últimos, donde también hay nombres de varias palabras. Como se barajan, al reintentar te toca una distinta.',
          ],
        },
        {
          heading: 'Las tres dificultades',
          list: [
            'Fácil: 8 globos y una vocal descubierta al empezar.',
            'Normal: 6 globos.',
            'Difícil: 4 globos. Los niveles que ganas así quedan marcados con 🔥.',
          ],
          body: [
            'La regla de las estrellas es la misma en todas. En Normal y Difícil, si pierdes dos veces seguidas, la siguiente partida empieza con una letra de regalo.',
          ],
        },
        {
          heading: 'Los poderes',
          body: [
            'Solo puedes usar un poder por ronda:',
            'La primera vez que superas los niveles 5, 10 y 15 de cada mundo, un cofre te da una lupa, una escoba y un escudo, en ese orden. Además, cada tres victorias recibes una unidad del poder del que tengas menos.',
          ],
          list: [
            'Lupa: descubre una letra de la palabra.',
            'Escoba: elimina hasta tres letras que no están.',
            'Escudo: el siguiente fallo no te cuesta un globo.',
          ],
        },
        {
          heading: 'Reto del día',
          body: [
            'Cada día hay una palabra especial, elegida entre los mundos que ya abriste. Al ganarla recibes un poder y sumas un día a tu racha. Si un día no la ganas, la racha vuelve a empezar.',
          ],
        },
        {
          heading: 'Modo de 2 jugadores',
          body: [
            'Se juega en un solo dispositivo, por turnos. Una persona escribe una palabra secreta de 3 a 20 letras, con una pista opcional, y le pasa el juego a la otra. Si la adivina, el punto es suyo; si no, es de quien la escribió. Después cambian los papeles.',
            'En cada ronda hay un poder de cada tipo disponible, aunque solo se puede usar uno. Estas partidas no gastan los poderes que ganaste en solitario. El juego rechaza groserías en las palabras y las pistas.',
          ],
        },
        {
          heading: 'Con qué letras conviene empezar',
          body: [
            'Este es el porcentaje de las 270 palabras en español del juego que contiene cada letra:',
            'La mejor primera letra depende del mundo. En Países, la A está en el 89 % de las palabras; en Frutas, en el 82 %. En Profesiones conviene empezar por la O (71 %), y en Animales y Deportes la O también supera a la A.',
            'Deja para el final la X, la W, la Ñ y la K: ninguna llega al 3 % de las palabras.',
          ],
          list: ['A: 71 %', 'O: 52 %', 'E: 44 %', 'R: 42 %', 'I: 40 %', 'N: 34 %'],
        },
        {
          heading: 'Consejos para conseguir tres estrellas',
          list: [
            'Usa el nombre del mundo como pista: cuando tengas dos o tres letras, repasa mentalmente las opciones.',
            'Guarda la lupa para cuando te falte poco. Descubre una letra al azar, y al principio probablemente la habrías acertado sola.',
            'Usa la escoba cuando ya pusiste las vocales y dudas entre varias consonantes.',
            'Activa el escudo antes de arriesgar una letra poco común.',
            'Si buscas estrellas y no la marca 🔥, juega en Fácil: la vocal de regalo ayuda y las estrellas cuentan igual.',
          ],
        },
        {
          heading: 'Preguntas frecuentes',
          faq: [
            { q: '¿Es gratis?', a: 'Sí. Se juega en el navegador, sin registrarte ni descargar nada.' },
            { q: '¿En qué idiomas está?', a: 'En español, inglés y portugués, con 270 palabras en cada uno. Usa el idioma de tu navegador, no el que elijas en esta página.' },
            { q: '¿Se guarda mi progreso?', a: 'Sí, en el navegador que estés usando. No pasa de un dispositivo a otro, y se pierde si borras los datos del sitio. Más detalles en la [política de privacidad](/privacy).' },
            { q: '¿Por qué no suena la música?', a: 'Viene apagada; los efectos sí están activos. Puedes cambiar ambos con los botones del menú.' },
            { q: '¿Encontraste un error o una palabra rara?', a: 'Cuéntamelo desde el [formulario de contacto](/#contact).' },
          ],
        },
      ],
    },
    en: {
      title: 'How to play Word Float!',
      intro:
        'Floaty hangs from a bunch of balloons and there is a hidden word. Every wrong letter pops a balloon. Guess the word before they are all gone.',
      shots: ['The Fruits path, with a chest on level 10', 'A round', 'The 2-player mode'],
      sections: [
        {
          heading: 'Basic rules',
          list: [
            'Tap a letter on screen or use your computer keyboard.',
            'If the letter is in the word, it appears in every position.',
            'If it is not, you lose a balloon. Repeating a letter costs nothing.',
            'Accents do not matter: A also reveals Á. In Spanish, Ñ is a separate letter.',
            'You win by completing the word. You lose when the last balloon pops.',
          ],
        },
        {
          heading: 'Worlds, levels and stars',
          body: [
            'There are six worlds with 15 levels each. Fruits is open from the start and the rest unlock with the stars you collect: Animals at 10, Food at 20, Countries at 30, Sports at 40 and Jobs at 50.',
            'You get three stars with at most one miss, two with two or three misses, and one with more. You can replay a level to improve: your best result is always kept.',
            'Words get longer as you advance, and they are shuffled, so retrying a level gives you a different one.',
          ],
        },
        {
          heading: 'The three difficulties',
          list: [
            'Easy: 8 balloons and one vowel revealed at the start.',
            'Normal: 6 balloons.',
            'Hard: 4 balloons. Levels you win this way are marked with 🔥.',
          ],
          body: [
            'The star rule is the same in all of them. In Normal and Hard, if you lose twice in a row, the next round starts with a free letter.',
          ],
        },
        {
          heading: 'Powers',
          body: [
            'You can only use one power per round:',
            'The first time you beat levels 5, 10 and 15 of each world, a chest gives you a magnifier, a broom and a shield, in that order. Every three wins you also get one unit of the power you have least of.',
          ],
          list: [
            'Magnifier: reveals a letter of the word.',
            'Broom: removes up to three letters that are not in it.',
            'Shield: your next miss does not cost a balloon.',
          ],
        },
        {
          heading: 'Daily challenge',
          body: [
            'Every day there is a special word, chosen from the worlds you have opened. Winning it gives you a power and adds a day to your streak. If you miss a day, the streak starts over.',
          ],
        },
        {
          heading: '2-player mode',
          body: [
            'It is played on a single device, in turns. One person types a secret word of 3 to 20 letters, with an optional clue, and passes the game to the other. If they guess it, the point is theirs; if not, it goes to whoever wrote it. Then the roles swap.',
            'Each round offers one power of each type, although only one can be used. These games do not spend the powers you earned playing solo. The game rejects swear words in words and clues.',
          ],
        },
        {
          heading: 'Which letters to try first',
          body: [
            'This is the share of the game’s 270 English words that contain each letter:',
            'Leave X, J and Q for last: none of them reaches 2% of the words.',
          ],
          list: ['A: 59%', 'E: 54%', 'R: 43%', 'I: 37%', 'N: 36%', 'O: 34%'],
        },
        {
          heading: 'Tips for three stars',
          list: [
            'Use the world’s name as a clue: once you have two or three letters, run through the options in your head.',
            'Save the magnifier for when you are close. It reveals a random letter, and early on you would probably have found it yourself.',
            'Use the broom once you have placed the vowels and hesitate between several consonants.',
            'Turn on the shield before risking an uncommon letter.',
            'If you want stars rather than the 🔥 mark, play on Easy: the free vowel helps and the stars count the same.',
          ],
        },
        {
          heading: 'Frequently asked questions',
          faq: [
            { q: 'Is it free?', a: 'Yes. It runs in your browser, with no sign-up or download.' },
            { q: 'Which languages does it support?', a: 'English, Spanish and Portuguese, with 270 words each. It uses your browser’s language, not the one you choose on this page.' },
            { q: 'Is my progress saved?', a: 'Yes, in the browser you are using. It does not move between devices, and it is lost if you clear the site’s data. More details in the [privacy policy](/privacy).' },
            { q: 'Why is there no music?', a: 'It is off by default; sound effects are on. You can change both with the buttons on the menu.' },
            { q: 'Found a bug or an odd word?', a: 'Tell me through the [contact form](/#contact).' },
          ],
        },
      ],
    },
  },
}
