/**
 * Site copy for Spanish (default) and English.
 * Keys use dot notation via LanguageProvider's t() helper.
 */

export const SUPPORTED_LANGS = ['es', 'en']

export const translations = {
  es: {
    nav: {
      about: 'Sobre mí',
      videos: 'Videos',
      blog: 'Artículos',
      games: 'Apps y juegos',
      contact: 'Contacto',
      subscribe: 'Suscribirme',
      subscribeAria: 'Suscribirse al canal de YouTube',
      toggleMenu: 'Abrir o cerrar menú',
      mainMenu: 'Menú principal',
    },
    home: {
      title: 'Programa en tu Mac sin soltar el teclado',
      intro:
        'Artículos y videos en español sobre terminal, Git, Raycast, editores y WordPress, hechos por un desarrollador con más de 13 años de experiencia.',
      read: 'Leer los artículos',
      watch: 'Ver los videos',
      topicsLabel: 'Temas',
      hint: 'Pulsa una tecla amarilla, aquí o en tu teclado.',
      hintTouch: 'Toca una tecla amarilla.',
      keysOn: 'Usar mi teclado: sí',
      keysOff: 'Usar mi teclado: no',
      soundOn: 'Sonido: sí',
      soundOff: 'Sonido: no',
      articleOne: 'artículo',
      articleMany: 'artículos',
      articlesTitle: 'Artículos por tema',
      articlesIntro: 'Guías con los comandos, las alternativas y los errores más comunes.',
      allArticles: 'Ver todos los artículos',
      subscribersPre: 'Ya somos',
      subscribersPost: 'suscriptores en el canal.',
      subscribe: 'Suscribirme en YouTube',
      appsTitle: 'También hago apps y juegos',
      appsIntro: 'Puedes probarlos aquí mismo.',
      gamePlay: 'Jugar a Word Float',
      fluidzones: {
        headline: ['Un clic.', 'Tu espacio de trabajo, listo.'],
        description:
          'Abre todas tus apps y pone cada ventana en su sitio. Lo configuras una vez y lo usas todas las mañanas.',
        story: 'Es la primera app que hice en Swift y a la que más cariño le tengo.',
        get: 'Conseguir FluidZones',
        needs: 'Gratis, con funciones Premium de pago único. Necesita macOS 15 y un Mac con Apple Silicon.',
        copy: 'Copiar el comando de Homebrew',
        copied: 'Comando copiado',
        launch: 'Inicia una escena',
        launching: 'Iniciando…',
        ready: 'Todo en su sitio.',
        drag: 'Arrastra las ventanas y vuelve a iniciarla.',
        close: 'Cerrar y guardar',
        restore: 'Restaurar',
        closed: 'Todo cerrado, y cada posición guardada para mañana. Es una función Premium.',
        notice: 'Programar, en 10 min',
        now: 'Iniciar ahora',
        zones: {
          left: 'Izquierda',
          center: 'Centro',
          right: 'Derecha',
          top: 'Arriba',
          topRight: 'Arriba a la derecha',
          bottomLeft: 'Abajo a la izquierda',
          bottomRight: 'Abajo a la derecha',
        },
        features: {
          zones: {
            title: 'Dibuja tus zonas una sola vez',
            text: 'Cada app aparece donde la dibujaste, también con varios monitores. Función Premium.',
            draw: 'Arrastra sobre un monitor para dibujar una zona.',
            pick: 'Elige una distribución.',
            layout: 'Distribución',
            clear: 'Borrar las zonas',
          },
          schedule: {
            title: 'Se inicia sola',
            text: 'Elige los días y la hora. Función Premium.',
            action: 'Pulsa el reloj para adelantarlo a las 9:00',
            press: 'Pulsa el reloj',
          },
          anywhere: {
            title: 'Iníciala desde cualquier app',
            text: 'Con un atajo, la barra de menús, un enlace, Raycast, Alfred o Siri.',
            action: 'Pulsa el atajo, Command + 1',
            press: 'Pulsa el atajo',
          },
        },
        coupon: {
          title: 'Un clic abre tu espacio de trabajo. Otro te quita el {percent} %.',
          text: 'Es el código de lanzamiento de FluidZones Premium. El botón abre la página de pago con el descuento ya aplicado.',
          buy: 'Comprar con {percent} % menos',
        },
        scenes: { code: 'Programar', write: 'Escribir', design: 'Diseñar' },
        windows: {
          editor: 'Editor',
          notes: 'Notas',
          music: 'Música',
          design: 'Diseño',
          browser: 'Navegador',
          terminal: 'Terminal',
        },
      },
      wordFloat: {
        word: 'Palabra',
        hidden: 'letra oculta',
        keys: 'Letras',
        left3: 'Te quedan 3 globos',
        left2: 'Te quedan 2 globos',
        left1: 'Te queda 1 globo',
        won: '¡La encontraste!',
        lost: 'Sin globos',
        again: 'Otra vez',
      },
      sipfall: {
        description:
          'A las horas que elijas, el agua cubre la pantalla de tu Mac durante cinco segundos. Después, te tomas un sorbo.',
        facts: 'Es una app nativa para Mac, hecha en Swift. Gratis, sin cuenta y sin conexión a internet.',
        soon: 'Muy pronto en la Mac App Store',
        visit: 'Conocer Sipfall',
        key: 'agua',
        keyLabel: 'Haz que caiga el agua',
        press: 'Pulsa la tecla',
        sip: 'Ahora, toma un sorbo',
      },
      aboutMore: 'Más sobre mí',
      factWork: 'Oficio',
      factTeams: 'Equipos',
      factCommunity: 'Comunidad',
      contactTitle: 'Trabajemos juntos',
      topics: {
        g: 'Git',
        t: 'Terminal',
        r: 'Raycast',
        c: 'Cursor',
        v: 'VS Code',
        w: 'WordPress',
        j: 'Juegos',
      },
    },
    about: {
      imageAlt: 'Yan Vallejo en su espacio de trabajo',
      yearsBadge: 'Años programando',
      badge: 'Perfil del Creador',
      heading: 'Hola, soy Yan Vallejo',
      introBefore: 'Creador de ',
      introAfter:
        '. Mi misión es compartirte el conjunto de herramientas exactas (workflows en Mac, terminal, Git, WordPress) que uso en el mundo real para que seas un desarrollador más eficiente.',
      feature1Title: 'Desarrollador Web',
      feature1Desc:
        'Más de 13 años creando soluciones web y flujos de trabajo eficientes.',
      feature2Title: 'Experiencia Global',
      feature2Desc:
        'Trabajo remoto con equipos de Perú, México, USA, Austria, Costa Rica y Colombia.',
      feature3Title: 'Comunidad WordPress',
      feature3Desc:
        'Organizador de la comunidad local de WordPress, compartiendo conocimiento mes a mes.',
      feature4Title: 'Productividad Extrema',
      feature4Desc:
        'Enseño herramientas reales que uso en el día a día para trabajar mejor y más rápido.',
    },
    courses: {
      badge: 'Cursos Premium',
      titleLine1: 'Desarrolla habilidades',
      titleLine2: 'listas para el mundo real',
      description:
        'Aprende a trabajar como un profesional: desde tu entorno local, al control de tu código y la gestión de proyectos web.',
      ctaUdemy: 'Ver en Udemy',
      mostPopular: 'Más popular',
      placeholderNote:
        '* Los cursos mostrados son de ejemplo. Los cursos reales se añadirán pronto.',
      placeholder1Title: 'Productividad Extrema en Mac para Devs',
      placeholder1Desc:
        'Domina Raycast, Amphetamine, Atajos y más herramientas exclusivas de MacOS.',
      placeholder2Title: 'Domina Git y Control de Versiones con Fork',
      placeholder2Desc:
        'Aprende a realizar merges visuales y ten control total de tu código sin sufrir.',
      placeholder3Title: 'Desarrollo de Temas en WordPress',
      placeholder3Desc:
        'Crea temas profesionales desde cero, usa campos condicionales y personaliza el panel.',
    },
    youtube: {
      badge: 'YouTube',
      headline: 'Últimos videos',
      description:
        'Tutoriales útiles, tips de terminal y herramientas de productividad para mejorar tu día a día como desarrollador en el ecosistema Mac.',
      subscribers: 'suscriptores',
      viewAll: 'Ver todos los videos',
    },
    contact: {
      badge: 'Contacto',
      titleLine1: 'Trabajemos',
      titleLine2: 'juntos',
      intro:
        '¿Tienes un gran proyecto en mente o buscas un desarrollador web? Me encantaría escucharte.',
      emailTitle: 'Email',
      emailSubtitle: 'Suelo responder en 24 horas',
      freelanceTitle: 'Proyectos Freelance',
      freelanceSubtitle: 'Disponible para proyectos remotos',
      formBadge: 'Formulario directo',
      labelName: 'Nombre',
      labelEmail: 'Email',
      labelCompany: 'Compañía',
      labelCompanyOptional: '(opcional)',
      labelMessage: 'Mensaje',
      placeholderName: 'Tu nombre',
      placeholderEmail: 'tu@correo.com',
      placeholderCompany: 'El nombre de tu empresa',
      placeholderMessage: 'Cuéntame sobre tu proyecto o idea...',
      success:
        '¡Mensaje enviado! Te responderé lo más pronto posible.',
      error:
        'Hubo un error al enviar el mensaje. Por favor intenta de nuevo.',
      sending: 'Enviando...',
      submit: 'Enviar mensaje',
      submitErrorClient: 'Error al enviar el formulario',
      consent: 'Al enviar, autorizas el uso de tus datos para responderte, según la',
      consentLink: 'política de privacidad',
    },
    games: {
      title: 'Apps y juegos',
      subtitle: 'Los diseño y programo yo: apps nativas para Mac y juegos que funcionan en el navegador.',
      macApp: 'App para Mac',
      browserGame: 'Juego para el navegador',
      free: 'Gratis, sin descargar ni registrarte. Tu progreso se guarda en el navegador.',
      play: 'Jugar',
      fullscreen: 'Pantalla completa',
      back: 'Volver a apps y juegos',
      alsoOn: 'También en',
      frameTitle: 'Juego',
    },
    footer: {
      tagline:
        'Comunidad de desarrolladores aprendiendo y creciendo juntos.',
      copyright: 'Todos los derechos reservados.',
      madeWith: 'Hecho con',
      forCommunity: 'para la comunidad',
      privacy: 'Privacidad y cookies',
      terms: 'Términos de uso',
    },
    pages: {
      updated: 'Última actualización:',
    },
  },
  en: {
    nav: {
      about: 'About',
      videos: 'Videos',
      blog: 'Articles',
      games: 'Apps & games',
      contact: 'Contact',
      subscribe: 'Subscribe',
      subscribeAria: 'Subscribe to the YouTube channel',
      toggleMenu: 'Toggle menu',
      mainMenu: 'Main menu',
    },
    home: {
      title: 'Code on your Mac without leaving the keyboard',
      intro:
        'Articles and videos in Spanish about the terminal, Git, Raycast, editors and WordPress, by a developer with over 13 years of experience.',
      read: 'Read the articles',
      watch: 'Watch the videos',
      topicsLabel: 'Topics',
      hint: 'Press a yellow key, here or on your keyboard.',
      hintTouch: 'Tap a yellow key.',
      keysOn: 'Use my keyboard: on',
      keysOff: 'Use my keyboard: off',
      soundOn: 'Sound: on',
      soundOff: 'Sound: off',
      articleOne: 'article',
      articleMany: 'articles',
      articlesTitle: 'Articles by topic',
      articlesIntro:
        'Guides with the commands, the alternatives and the most common errors. In Spanish.',
      allArticles: 'See all articles',
      subscribersPre: 'The channel has',
      subscribersPost: 'subscribers.',
      subscribe: 'Subscribe on YouTube',
      appsTitle: 'I also make apps and games',
      appsIntro: 'You can try them right here.',
      gamePlay: 'Play Word Float',
      fluidzones: {
        headline: ['One click.', 'Your workspace, ready.'],
        description:
          'It opens all your apps and puts every window in its place. Set it up once and use it every morning.',
        story: 'It is the first app I made in Swift, and the one I am fondest of.',
        get: 'Get FluidZones',
        needs: 'Free, with one-time-purchase Premium features. Needs macOS 15 and a Mac with Apple Silicon.',
        copy: 'Copy the Homebrew command',
        copied: 'Command copied',
        launch: 'Launch a scene',
        launching: 'Launching…',
        ready: 'Everything in its place.',
        drag: 'Drag the windows and launch it again.',
        close: 'Close and save',
        restore: 'Restore',
        closed: 'Everything closed, and every position saved for tomorrow. It is a Premium feature.',
        notice: 'Code, in 10 min',
        now: 'Launch now',
        zones: {
          left: 'Left',
          center: 'Center',
          right: 'Right',
          top: 'Top',
          topRight: 'Top right',
          bottomLeft: 'Bottom left',
          bottomRight: 'Bottom right',
        },
        features: {
          zones: {
            title: 'Draw your zones just once',
            text: 'Every app lands where you drew it, across monitors too. Premium feature.',
            draw: 'Drag on a monitor to draw a zone.',
            pick: 'Pick a layout.',
            layout: 'Layout',
            clear: 'Clear the zones',
          },
          schedule: {
            title: 'It launches itself',
            text: 'Choose the days and the time. Premium feature.',
            action: 'Press the clock to skip to 9:00',
            press: 'Press the clock',
          },
          anywhere: {
            title: 'Launch it from any app',
            text: 'With a shortcut, the menu bar, a link, Raycast, Alfred or Siri.',
            action: 'Press the shortcut, Command + 1',
            press: 'Press the shortcut',
          },
        },
        coupon: {
          title: 'One click opens your workspace. Another takes {percent}% off.',
          text: 'It is the launch code for FluidZones Premium. The button opens the checkout with the discount already applied.',
          buy: 'Buy with {percent}% off',
        },
        scenes: { code: 'Code', write: 'Write', design: 'Design' },
        windows: {
          editor: 'Editor',
          notes: 'Notes',
          music: 'Music',
          design: 'Design',
          browser: 'Browser',
          terminal: 'Terminal',
        },
      },
      wordFloat: {
        word: 'Word',
        hidden: 'hidden letter',
        keys: 'Letters',
        left3: '3 balloons left',
        left2: '2 balloons left',
        left1: '1 balloon left',
        won: 'You found it!',
        lost: 'No balloons left',
        again: 'Try again',
      },
      sipfall: {
        description:
          'At the times you choose, water covers your Mac’s screen for five seconds. Then you take a sip.',
        facts: 'It is a native Mac app made with Swift. Free, no account and no internet connection.',
        soon: 'Coming soon to the Mac App Store',
        visit: 'Meet Sipfall',
        key: 'water',
        keyLabel: 'Make the water fall',
        press: 'Press the key',
        sip: 'Now take a sip',
      },
      aboutMore: 'More about me',
      factWork: 'Work',
      factTeams: 'Teams',
      factCommunity: 'Community',
      contactTitle: 'Let’s work together',
      topics: {
        g: 'Git',
        t: 'Terminal',
        r: 'Raycast',
        c: 'Cursor',
        v: 'VS Code',
        w: 'WordPress',
        j: 'Games',
      },
    },
    about: {
      imageAlt: 'Yan Vallejo at his workspace',
      yearsBadge: 'Years coding',
      badge: 'Creator profile',
      heading: 'Hi, I’m Yan Vallejo',
      introBefore: 'Creator of ',
      introAfter:
        '. My mission is to share the exact toolkit (Mac workflows, terminal, Git, WordPress) I use in the real world so you can become a more efficient developer.',
      feature1Title: 'Web Developer',
      feature1Desc:
        'Over 13 years building web solutions and efficient workflows.',
      feature2Title: 'Global experience',
      feature2Desc:
        'Remote work with teams in Peru, Mexico, the US, Austria, Costa Rica, and Colombia.',
      feature3Title: 'WordPress community',
      feature3Desc:
        'Organizer of the local WordPress community, sharing knowledge every month.',
      feature4Title: 'Extreme productivity',
      feature4Desc:
        'I teach real tools I use day to day to work better and faster.',
    },
    courses: {
      badge: 'Premium courses',
      titleLine1: 'Build skills',
      titleLine2: 'ready for the real world',
      description:
        'Learn to work like a pro: from your local environment to version control and web project delivery.',
      ctaUdemy: 'View on Udemy',
      mostPopular: 'Most popular',
      placeholderNote:
        '* Courses shown are examples. Real courses will be added soon.',
      placeholder1Title: 'Extreme Mac productivity for developers',
      placeholder1Desc:
        'Master Raycast, Amphetamine, Shortcuts, and more macOS-only tools.',
      placeholder2Title: 'Master Git and version control with Fork',
      placeholder2Desc:
        'Learn visual merges and stay in full control of your codebase—without the pain.',
      placeholder3Title: 'WordPress theme development',
      placeholder3Desc:
        'Build professional themes from scratch, use conditional fields, and customize the admin.',
    },
    youtube: {
      badge: 'YouTube',
      headline: 'Latest videos',
      description:
        'Practical tutorials, terminal tips, and productivity tools to improve your day-to-day as a developer on Mac.',
      subscribers: 'subscribers',
      viewAll: 'View all videos',
    },
    contact: {
      badge: 'Contact',
      titleLine1: 'Let’s work',
      titleLine2: 'together',
      intro:
        'Have a big idea in mind or looking for a web developer? I’d love to hear from you.',
      emailTitle: 'Email',
      emailSubtitle: 'I usually reply within 24 hours',
      freelanceTitle: 'Freelance projects',
      freelanceSubtitle: 'Available for remote engagements',
      formBadge: 'Direct form',
      labelName: 'Name',
      labelEmail: 'Email',
      labelCompany: 'Company',
      labelCompanyOptional: '(optional)',
      labelMessage: 'Message',
      placeholderName: 'Your name',
      placeholderEmail: 'you@example.com',
      placeholderCompany: 'Your company name',
      placeholderMessage: 'Tell me about your project or idea...',
      success:
        'Message sent! I’ll get back to you as soon as possible.',
      error:
        'Something went wrong while sending your message. Please try again.',
      sending: 'Sending...',
      submit: 'Send message',
      submitErrorClient: 'Error submitting the form',
      consent: 'By sending, you authorize the use of your data to reply to you, under the',
      consentLink: 'privacy policy',
    },
    games: {
      title: 'Apps & games',
      subtitle: 'I design and code them myself: native Mac apps and games that run in the browser.',
      macApp: 'Mac app',
      browserGame: 'Browser game',
      free: 'Free, with no download or sign-up. Your progress is saved in the browser.',
      play: 'Play',
      fullscreen: 'Fullscreen',
      back: 'Back to apps & games',
      alsoOn: 'Also on',
      frameTitle: 'Game',
    },
    footer: {
      tagline:
        'A community of developers learning and growing together.',
      copyright: 'All rights reserved.',
      madeWith: 'Made with',
      forCommunity: 'for the community',
      privacy: 'Privacy and cookies',
      terms: 'Terms of use',
    },
    pages: {
      updated: 'Last updated:',
    },
  },
}

/**
 * Resolve a dot-notated key from a nested object.
 */
export function getNested(obj, path) {
  if (!obj || !path) return undefined
  const parts = path.split('.')
  let cur = obj
  for (const p of parts) {
    if (cur == null || typeof cur !== 'object') return undefined
    cur = cur[p]
  }
  return cur
}
