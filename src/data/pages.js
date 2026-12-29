/**
 * Long-form copy for /about, /privacy and /terms, rendered by TextPage.
 * Paragraphs and list items accept [text](url) links.
 * When what the site collects or stores changes, update `privacy` and its date.
 */
const EMAIL = '[contacto@aprendiendoando.com](mailto:contacto@aprendiendoando.com)'

export const PAGES = {
  about: {
    es: {
      title: 'Sobre mí',
      intro:
        'Soy Yan Vallejo, desarrollador web en Colombia y creador de AprendiendoAndo, un proyecto para trabajar mejor en Mac y escribir mejor software.',
      sections: [
        {
          heading: 'Qué hago',
          body: [
            'Llevo más de 13 años creando soluciones web. He trabajado en remoto con equipos de Perú, México, Estados Unidos, Austria, Costa Rica y Colombia, y organizo la comunidad local de WordPress, donde compartimos conocimiento mes a mes.',
          ],
        },
        {
          heading: 'Qué es AprendiendoAndo',
          body: [
            'Empezó como [un canal de YouTube](https://www.youtube.com/@AprendiendoAndo) en español. Hoy reúne más de 300 videos en los que muestro, paso a paso, las herramientas que uso en mi día a día:',
          ],
          list: [
            'La terminal de Mac y cómo personalizarla.',
            'Git, desde los comandos hasta clientes visuales como Fork.',
            'Aplicaciones para trabajar más rápido, como Raycast.',
            'WordPress: entornos locales y desarrollo avanzado.',
          ],
        },
        {
          heading: 'También hago apps y juegos',
          body: [
            'En [Apps y juegos](/games) están FluidZones y Sipfall, mis dos apps para Mac, y los juegos casuales gratuitos que se juegan en el navegador. El primero es [Word Float!](/games/word-float), para adivinar palabras en español, inglés y portugués, a solas o con otra persona.',
          ],
        },
        {
          heading: 'Hablemos',
          body: [
            `Si tienes un proyecto, una pregunta sobre un video o encontraste un error, escríbeme desde el [formulario de contacto](/#contact) o a ${EMAIL}.`,
          ],
        },
      ],
    },
    en: {
      title: 'About me',
      intro:
        'I’m Yan Vallejo, a web developer in Colombia and the creator of AprendiendoAndo, a project about working better on a Mac and writing better software.',
      sections: [
        {
          heading: 'What I do',
          body: [
            'I have been building web solutions for more than 13 years. I have worked remotely with teams in Peru, Mexico, the United States, Austria, Costa Rica and Colombia, and I organize the local WordPress community, where we share knowledge every month.',
          ],
        },
        {
          heading: 'What AprendiendoAndo is',
          body: [
            'It started as [a YouTube channel](https://www.youtube.com/@AprendiendoAndo) in Spanish. It now has more than 300 videos where I show, step by step, the tools I use every day:',
          ],
          list: [
            'The Mac terminal and how to customize it.',
            'Git, from the commands to visual clients such as Fork.',
            'Apps that speed up your work, such as Raycast.',
            'WordPress: local environments and advanced development.',
          ],
        },
        {
          heading: 'I also make apps and games',
          body: [
            'In [Apps & games](/games) you will find FluidZones and Sipfall, my two Mac apps, and the free casual games that run in the browser. The first one is [Word Float!](/games/word-float), a word guessing game in Spanish, English and Portuguese, for one or two players.',
          ],
        },
        {
          heading: 'Get in touch',
          body: [
            `If you have a project, a question about a video or found a mistake, use the [contact form](/#contact) or write to ${EMAIL}.`,
          ],
        },
      ],
    },
  },

  privacy: {
    updated: '2026-12-28',
    es: {
      title: 'Política de privacidad y cookies',
      intro:
        'Aquí explico qué datos trata aprendiendoando.com, para qué, quién más interviene y cómo puedes ejercer tus derechos.',
      sections: [
        {
          heading: 'Responsable',
          body: [
            `El responsable del tratamiento es Yan Vallejo, con domicilio en Colombia. Yo mismo atiendo las peticiones, consultas y reclamos sobre datos personales en ${EMAIL}.`,
          ],
        },
        {
          heading: 'Qué datos se tratan y para qué',
          list: [
            'Formulario de contacto: nombre, correo, mensaje y, si quieres, empresa. Los uso solo para responderte. Recibes una copia del mensaje en el correo que indiques.',
            'Estadísticas de uso: páginas visitadas, tipo de dispositivo y navegador, ubicación aproximada y si se envió el formulario. Sirven para saber qué contenido resulta útil.',
            'Registros técnicos: el proveedor de alojamiento procesa datos como la dirección IP para entregar las páginas y proteger el servicio.',
          ],
          body: [
            'No vendo tus datos ni te añado a listas de correo. No pido datos sensibles, así que no los incluyas en el formulario.',
          ],
        },
        {
          heading: 'Cookies y almacenamiento en tu navegador',
          list: [
            'Google Analytics usa cookies para distinguir visitas y medir el uso del sitio.',
            'El sitio guarda en tu navegador el tema (claro u oscuro) y el idioma que elijas.',
            'Los juegos guardan tu progreso en tu navegador. Esa información no se me envía.',
          ],
          body: [
            'Puedes borrar o bloquear las cookies y el almacenamiento desde la configuración de tu navegador; perderás tus preferencias y el progreso de los juegos. También puedes instalar el [complemento de inhabilitación de Google Analytics](https://tools.google.com/dlpage/gaoptout).',
          ],
        },
        {
          heading: 'Publicidad',
          body: [
            'Este sitio puede mostrar anuncios de Google AdSense. En ese caso:',
          ],
          list: [
            'Proveedores externos, incluido Google, usan cookies para mostrar anuncios según tus visitas anteriores a este sitio o a otros.',
            'Las cookies de publicidad permiten a Google y a sus socios mostrarte anuncios basados en tus visitas a este y otros sitios.',
            'Puedes desactivar la publicidad personalizada en la [configuración de anuncios de Google](https://www.google.com/settings/ads), o la de otros proveedores en [aboutads.info](http://www.aboutads.info/choices/).',
          ],
        },
        {
          heading: 'Quién más interviene',
          list: [
            'Vercel: alojamiento del sitio.',
            'Resend: envío de los mensajes del formulario.',
            'Google: estadísticas y publicidad. Consulta [cómo usa Google los datos de los sitios asociados](https://policies.google.com/technologies/partner-sites).',
          ],
          body: [
            'Estos proveedores pueden procesar datos en servidores fuera de Colombia, por ejemplo en Estados Unidos. El sitio también enlaza a otros, como YouTube, que tienen sus propias políticas.',
          ],
        },
        {
          heading: 'Cuánto tiempo se conservan',
          body: [
            'Conservo los mensajes del formulario mientras hagan falta para atender tu solicitud y la conversación que surja de ella, o hasta que pidas que los elimine, salvo que una obligación legal exija guardarlos más tiempo.',
          ],
        },
        {
          heading: 'Tus derechos',
          body: ['Según la Ley 1581 de 2012 de Colombia, puedes:'],
          list: [
            'Conocer, actualizar y rectificar tus datos, y acceder a ellos gratis.',
            'Pedir prueba de la autorización que diste.',
            'Saber qué uso se les ha dado.',
            'Revocar la autorización o pedir que se eliminen.',
            'Presentar una queja ante la Superintendencia de Industria y Comercio (SIC), después de haberme hecho la consulta o el reclamo.',
          ],
        },
        {
          heading: 'Cómo ejercerlos',
          body: [
            `Escribe a ${EMAIL} con tu nombre, el correo que usaste y lo que solicitas.`,
            'Respondo las consultas en un máximo de 10 días hábiles, ampliable en 5. Los reclamos, en un máximo de 15 días hábiles, ampliable en 8. Si necesito más tiempo, te diré el motivo y la nueva fecha.',
          ],
        },
        {
          heading: 'Menores de edad',
          body: [
            'El formulario no está dirigido a menores de edad. Si crees que un menor envió sus datos, escríbeme y los eliminaré.',
          ],
        },
        {
          heading: 'Vigencia y cambios',
          body: [
            'Esta política rige desde la fecha indicada arriba. Si cambia de forma importante, lo anunciaré en el sitio antes de aplicar la nueva versión.',
          ],
        },
      ],
    },
    en: {
      title: 'Privacy and cookie policy',
      intro:
        'This page explains what data aprendiendoando.com processes, why, who else is involved and how to exercise your rights. If the two versions differ, the Spanish one prevails.',
      sections: [
        {
          heading: 'Data controller',
          body: [
            `The data controller is Yan Vallejo, based in Colombia. I personally handle requests, inquiries and complaints about personal data at ${EMAIL}.`,
          ],
        },
        {
          heading: 'What data is processed and why',
          list: [
            'Contact form: name, email, message and, optionally, company. I only use them to reply to you. A copy of the message is sent to the email address you enter.',
            'Usage statistics: pages visited, device and browser type, approximate location and whether the form was sent. They show which content is useful.',
            'Technical logs: the hosting provider processes data such as the IP address to deliver the pages and protect the service.',
          ],
          body: [
            'I do not sell your data or add you to mailing lists. I do not ask for sensitive data, so please do not include any in the form.',
          ],
        },
        {
          heading: 'Cookies and browser storage',
          list: [
            'Google Analytics uses cookies to tell visits apart and measure how the site is used.',
            'The site stores your chosen theme (light or dark) and language in your browser.',
            'Games store your progress in your browser. That information is not sent to me.',
          ],
          body: [
            'You can delete or block cookies and storage in your browser settings; you will lose your preferences and game progress. You can also install the [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).',
          ],
        },
        {
          heading: 'Advertising',
          body: ['This site may show Google AdSense ads. In that case:'],
          list: [
            'Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this site or other sites.',
            'Advertising cookies enable Google and its partners to serve ads based on your visits to this and other sites.',
            'You can opt out of personalized advertising in [Google Ads Settings](https://www.google.com/settings/ads), or for other vendors at [aboutads.info](http://www.aboutads.info/choices/).',
          ],
        },
        {
          heading: 'Who else is involved',
          list: [
            'Vercel: site hosting.',
            'Resend: delivery of contact form messages.',
            'Google: statistics and advertising. See [how Google uses data from partner sites](https://policies.google.com/technologies/partner-sites).',
          ],
          body: [
            'These providers may process data on servers outside Colombia, for example in the United States. The site also links to others, such as YouTube, which have their own policies.',
          ],
        },
        {
          heading: 'How long data is kept',
          body: [
            'I keep contact form messages for as long as needed to handle your request and the conversation that follows, or until you ask me to delete them, unless the law requires keeping them longer.',
          ],
        },
        {
          heading: 'Your rights',
          body: ['Under Colombian Law 1581 of 2012, you can:'],
          list: [
            'Know, update and correct your data, and access it free of charge.',
            'Ask for proof of the authorization you gave.',
            'Find out how it has been used.',
            'Withdraw your authorization or ask for deletion.',
            'File a complaint with the Superintendencia de Industria y Comercio (SIC), after sending me your inquiry or complaint.',
          ],
        },
        {
          heading: 'How to exercise them',
          body: [
            `Write to ${EMAIL} with your name, the email address you used and what you are requesting.`,
            'I answer inquiries within 10 business days, extendable by 5, and complaints within 15 business days, extendable by 8. If I need more time, I will tell you why and give you the new date.',
          ],
        },
        {
          heading: 'Minors',
          body: [
            'The form is not intended for minors. If you believe a minor has sent their data, write to me and I will delete it.',
          ],
        },
        {
          heading: 'Validity and changes',
          body: [
            'This policy applies from the date shown above. If it changes significantly, I will announce it on the site before applying the new version.',
          ],
        },
      ],
    },
  },

  terms: {
    updated: '2026-12-28',
    es: {
      title: 'Términos de uso',
      intro:
        'Estas son las condiciones para usar aprendiendoando.com, un sitio de Yan Vallejo, en Colombia. Al usarlo, las aceptas.',
      sections: [
        {
          heading: 'Qué ofrece el sitio',
          body: [
            'Contenido educativo sobre desarrollo web y productividad en Mac, juegos gratuitos y un formulario de contacto. Puedo cambiar, pausar o retirar cualquiera de ellos.',
          ],
        },
        {
          heading: 'Uso del contenido',
          body: [
            'Los textos, imágenes, videos y juegos son míos o se usan con permiso de sus autores. Puedes enlazarlos y citarlos mencionando la fuente. Para republicarlos completos o usarlos con fines comerciales, pídeme permiso antes.',
            'Puedes usar en tus proyectos, también comerciales, los comandos y fragmentos de código de los tutoriales. Los componentes de terceros conservan sus propias licencias.',
          ],
        },
        {
          heading: 'Uso aceptable',
          body: [
            'No uses el sitio para enviar spam, suplantar a otras personas, vulnerar su seguridad ni afectar su funcionamiento.',
          ],
        },
        {
          heading: 'Tutoriales y responsabilidad',
          body: [
            'Procuro que el contenido sea correcto, pero las herramientas cambian y puede quedar desactualizado. Haz una copia de seguridad antes de ejecutar comandos o modificar tu sistema.',
            'El sitio se ofrece tal como está. En la medida en que la ley lo permita, no respondo por daños derivados de su uso. Esto no limita los derechos que la ley te reconoce como consumidor.',
          ],
        },
        {
          heading: 'Enlaces y publicidad',
          body: [
            'El sitio enlaza a páginas de terceros y puede mostrar anuncios. No controlo su contenido, y un enlace o anuncio no implica que lo recomiende.',
          ],
        },
        {
          heading: 'Privacidad',
          body: [
            'La [política de privacidad y cookies](/privacy) explica cómo se tratan tus datos.',
          ],
        },
        {
          heading: 'Ley aplicable y cambios',
          body: [
            'Estos términos se rigen por las leyes de Colombia. Puedo actualizarlos; la fecha de arriba indica la versión vigente.',
            `Si tienes dudas, escribe a ${EMAIL}.`,
          ],
        },
      ],
    },
    en: {
      title: 'Terms of use',
      intro:
        'These are the conditions for using aprendiendoando.com, a site by Yan Vallejo, in Colombia. By using it, you accept them. If the two versions differ, the Spanish one prevails.',
      sections: [
        {
          heading: 'What the site offers',
          body: [
            'Educational content about web development and productivity on Mac, free games and a contact form. I may change, pause or remove any of them.',
          ],
        },
        {
          heading: 'Using the content',
          body: [
            'The texts, images, videos and games are mine or used with their authors’ permission. You may link to them and quote them with attribution. To republish them in full or use them commercially, ask me first.',
            'You may use the commands and code snippets from the tutorials in your projects, including commercial ones. Third-party components keep their own licenses.',
          ],
        },
        {
          heading: 'Acceptable use',
          body: [
            'Do not use the site to send spam, impersonate others, breach its security or disrupt it.',
          ],
        },
        {
          heading: 'Tutorials and liability',
          body: [
            'I try to keep the content correct, but tools change and it may become outdated. Make a backup before running commands or modifying your system.',
            'The site is provided as is. To the extent permitted by law, I am not liable for damage arising from its use. This does not limit your legal rights as a consumer.',
          ],
        },
        {
          heading: 'Links and advertising',
          body: [
            'The site links to third-party pages and may show ads. I do not control their content, and a link or ad is not an endorsement.',
          ],
        },
        {
          heading: 'Privacy',
          body: [
            'The [privacy and cookie policy](/privacy) explains how your data is processed.',
          ],
        },
        {
          heading: 'Governing law and changes',
          body: [
            'These terms are governed by the laws of Colombia. I may update them; the date above shows the current version.',
            `If you have questions, write to ${EMAIL}.`,
          ],
        },
      ],
    },
  },
}
