/**
 * =====================================================================
 *  CONFIGURACIÓN DEL CALENDARIO DE ADVIENTO (¡EL ÚNICO ARCHIVO QUE EDITAS!)
 * =====================================================================
 *
 *  ¿Cómo agregar un regalo nuevo?
 *  1. Guarda tu foto o video en la carpeta del día correspondiente,
 *     por ejemplo:  regalos/dia-02/foto.jpg   o   regalos/dia-05/video.mp4
 *  2. Busca ese día abajo y llena los campos que quieras usar:
 *
 *     - titulo:   (Opcional) Un título bonito para el día.
 *     - foto:     Ruta a UNA imagen, ej: "regalos/dia-02/foto.jpg"
 *     - fotos:    Lista de VARIAS imágenes (se verán como galería deslizable):
 *                 ["regalos/dia-02/1.jpg", "regalos/dia-02/2.jpg"]
 *     - video:    Ruta a un video (.mp4, .webm o .mov):
 *                 "regalos/dia-03/video.mp4"
 *     - frase:    Frase romántica que aparece debajo de la foto o video.
 *     - carta:    Una carta romántica completa (puedes combinarla con foto o sola):
 *                 {
 *                   saludo: "Mi amor,",
 *                   texto: [
 *                     "Primer párrafo de tu carta...",
 *                     "Segundo párrafo de tu carta..."
 *                   ],
 *                   firma: "Con todo mi amor ❤️"
 *                 }
 *     - cancion:  (Opcional) Un botón para abrir una canción especial en Spotify/YouTube:
 *                 { titulo: "Nuestra canción", url: "https://..." }
 *
 *  💡 Consejo: Si quieres probar cómo se ven los días futuros antes de que lleguen,
 *     abre la página agregando  ?vista=previa  al final de la dirección.
 *     Ella solo verá el link normal, donde cada día se desbloquea en su fecha real.
 */

window.CALENDARIO_CONFIG = {
  // Año y mes en el que se desbloquean los regalos (12 = Diciembre)
  anio: 2026,
  mes: 12,

  // Textos del encabezado (estilo sello navideño)
  tituloLinea1: "Calendario",
  tituloPrefijo: "de",
  tituloLinea2: "Adviento",
  subtitulo: "24 días de recuerdos, cartas y sorpresas hechas con todo mi amor para ti",

  // Mensaje cuando intenta abrir un día futuro
  mensajeBloqueado: "¡Paciencia, mi amor! Esta sorpresita todavía está envuelta bajo el árbol.",

  // ===================================================================
  //  LOS 24 DÍAS DE ADVIENTO (del 1 al 24 de diciembre)
  // ===================================================================
  dias: {
    1: {
      titulo: "Día 1 • ¡Bienvenida a diciembre!",
      foto: "regalos/dia-01/foto.jpg",
      frase: "Te amo, feliz inicio de tu mes favorito"
    },

    2: {
      titulo: "Día 2 • Recuerdos de enero",
      foto: "regalos/dia-02/foto.jpg",
      frase: "Un recuerdo hermoso del mes de enero juntitos, que lindo es recordar cada momento a tu ladito"
    },

    3: {
      titulo: "Día 3 • Nuestra primera gran aventura",
      foto: "regalos/dia-03/foto.jpg",
      frase: "De febrero hay mucho por recordar, el inicio de nuestra primera gran aventura. Espere al día 4 de su regalo para poder resumir lo maravilloso que fue nuestro viaje"
    },

    4: {
      titulo: "Día 4 • Nuestro viaje juntos ✈️",
      video: "regalos/dia-04/Febmarz.mp4",
      frase: "Partecita pequeña de lo hermoso que fue conocer un nuevo país juntitos, te amo tanto. Es muy lindo recordarte siempre"
    },

    5: {
      titulo: "Día 5 • Recuerdos de nuestras salidas ❤️",
      foto: "regalos/dia-05/foto.jpg",
      frase: "Día número 5 y aquí recuerditos de un mes muy bonito, ese 26 no pudimos salir en la noche recuerdo pero qué lindo recordar cada salida contigo. Te amo mucho y no me cansaré de decírtelo. Eres mi vida entera"
    },

    6: {
      titulo: "Día 6 • Nuestro viajecito a NYC 🗽",
      video: "regalos/dia-06/nyc.mp4",
      frase: "Pequeño recuerdo de lo que fue nuestro viajecito a NYC, faltaron muchísimas fotos pero qué lindo es recordar aquel viaje hermoso"
    },
    7: {
      titulo: "Día 7 • Todos los Winnie para ti 🍯",
      foto: "regalos/dia-07/foto.jpg",
      frase: "Tu amor por Winnie es tan lindo que quiero darte todos los Winnie del mundo mundial, te amo mi niña"
    },
    8: {
      titulo: "Día 8 • Un lugar hermoso juntos ✨",
      video: "regalos/dia-08/mejor-videito.mp4",
      frase: "Qué buen momento para recordar este hermoso momento de cuando visitamos este hermoso lugar, que no dejen de faltar conocer los mejores lugares del mundo juntos"
    },
    9: {
      titulo: "Día 9 • De vuelta juntos ❤️",
      foto: "regalos/dia-09/foto.jpg",
      frase: "Primeras saliditas juntos luego de regresar al país, te amo"
    },
    10: {
      titulo: "Día 10 • Primer viajecito en familia 🏖️",
      foto: "regalos/dia-10/foto.jpg",
      frase: "Primer viajecito con su familia, te amo mucho corazón"
    },
    11: {
      titulo: "Día 11 • Más viajecitos juntos 🌊",
      foto: "regalos/dia-11/foto.jpg",
      frase: "Más viajecitos hermosos juntos para recordar, te amo muchísimo. Que no nos falten nunca nunca los viajes lindos juntos"
    },
    12: {
      titulo: "Día 12 • Primera boda y primer concierto 🎶",
      foto: "regalos/dia-12/foto.jpg",
      frase: "Primera boda y primer concierto juntitos, que se vengan muchísimos más"
    },
    13: {
      titulo: "Día 13 • Nuestro viaje de aniversario ❤️",
      video: "regalos/dia-13/aniversario.mp4",
      frase: "El gran recuerdo de nuestro viaje de aniversario, fue tan hermoso que me emociona hacer este video y recordar tan lindo momento"
    },
    14: {
      titulo: "Día 14 • Cupón de amor para ti 🎟️❤️",
      fotos: [
        "regalos/dia-14/cupon.jpg",
        "regalos/dia-14/foto.jpg"
      ],
      frase: "Nunca dejes de ser ese apoyo tan lindo en mi vida"
    },
    15: {
      titulo: "Día 15 • Al infinito y más allá 🚀",
      foto: "regalos/dia-15/foto.jpg",
      frase: "Que siempre viajemos juntos al infinito y más allá"
    },
    16: {
      titulo: "Día 16 • Una cartita para ti 💌🎄",
      foto: "regalos/dia-16/foto.jpg",
      carta: {
        saludo: "Mi amor,",
        texto: [
          "Que nada ni nadie nos quite el espíritu navideño; por más que pasemos cositas malas, busquemos siempre la manera de solucionarlo juntos.",
          "Ahora sé que de mí depende muchísimo. Probablemente esté fallando en algo que no debería fallar, y lo malo para ambos es que no lo he notado como tal; sin embargo, siempre voy a poner como prioridad tus sentimientos y voy a enfocarme muchísimo en hacer que no te sientas mal ni incómoda conmigo.",
          "Te amo y no quiero perderte por nada del mundo. Recuerda siempre que no hay nada más lindo que amarte y sentir que me amas."
        ],
        firma: "Att: tu novio tontito a veces ❤️"
      }
    },
    17: {
      titulo: "Día 17 • Te amo 3 millones 💚",
      foto: "regalos/dia-17/foto.jpg",
      frase: "Nunca dejes de amarme, quererme y consentirme en todos los universos posibles, no permitamos que ningún mal nos haga separarnos. Estoy totalmente agradecido por hacer de este estreno un día tan especial, te amo 3 millones y en ningún universo dejes de amarme preciosa 💚"
    },
    18: {
      titulo: "Día 18 • Cupón de rollos de canela 🥐🎟️",
      fotos: [
        "regalos/dia-18/cupon.jpg",
        "regalos/dia-18/foto.jpg"
      ],
      frase: "Ya falta poco para Navidad y lo lindo de este pequeño detalle es que me hace recordar por fotos los diferentes momentos lindos que hemos tenido. No nos dejemos perder por nada del mundo."
    },
    19: {
      titulo: "Día 19 • Nuestros dibujitos a mano 💌",
      foto: "regalos/dia-19/foto.jpg",
      frase: "Tú haces buenos mis días ♥"
    },
    20: {
      titulo: "Día 20 • Nuestra playlist: Para mi bonita 🎶🏮",
      foto: "regalos/dia-20/foto.jpg",
      frase: "Creé esta playlist al poquito tiempo de hacernos novios y esta fue una de nuestras primeras fotitos. Hoy sigo viendo en ti la luz cada día, te amo mi bonita ✨❤️",
      spotifyEmbed: "https://open.spotify.com/embed/playlist/6F5yvE3Wn3SXmKWWK5gGff?utm_source=generator&theme=0",
      cancion: {
        titulo: "Abrir playlist completa en Spotify",
        url: "https://open.spotify.com/playlist/6F5yvE3Wn3SXmKWWK5gGff"
      }
    },
    21: {
      titulo: "Día 21 • Nuestra lista de deseos ✨",
      frase: "Todo lo que sueño vivir contigo... y espacio abierto para que agregues todos los planes lindos que quieras cumplir juntos ❤️",
      checklist: {
        encabezado: "Metas y sueños juntos ✨",
        placeholder: "Agrega aquí una idea o deseo juntos...",
        items: [
          "🗺️ Viajar por el país",
          "✈️ Salir del país",
          "🏡 Conocer pueblitos",
          "🍽️ Conocer restaurantes nuevos",
          "🥩 Conocer restaurantes de asados",
          "🎬 Ir al cine una vez por mes"
        ]
      }
    },
    22: {
      titulo: "Día 22 • Nuestro multiverso Marvel 🎬❤️",
      tiktok: {
        url: "https://vt.tiktok.com/ZSG7beR5H/",
        etiqueta: "🎬 Estreno especial • TikTok",
        titulo: "Te preparé este TikTok con todo mi corazón ❤️",
        boton: "▶ Toca aquí para verlo ✨",
        subtitulo: "Se abrirá directo en tu app de TikTok"
      },
      frase: "Muchísimas gracias corazón hermoso por permitirte ser parte de este multiverso de Marvel y de superhéroes y por hacerme el hombre más feliz con cada estreno que llega, amo cómo haces que cada película de Marvel sea más especial que la anterior, te amo y mi corazoncito está sumamente agradecido con todo lo que me brindas"
    },
    23: {
      titulo: "Día 23 • ¡Tu regalo va en camino! 🎁🎄",
      foto: "regalos/dia-23/foto.jpg",
      frase: "Para el día de hoy la sorpresa es presencial, el regalo va en camino a casa y llegará pronto. Espero hacerte muy feliz con el regalito navideño ❤️"
    },

    24: {
      titulo: "Día 24 • ¡Feliz Nochebuena, mi niña! 🎄❤️",
      foto: "regalos/dia-24/foto.jpg",
      frase: "Nuestro 2026 en una tira de recuerdos... y mi mayor regalo siempre eres tú ✨",
      carta: {
        saludo: "Feliz Nochebuena, mi niña ❤️",
        texto: [
          "Mi mayor regalo es tenerte y siempre lo ha sido. Me siento muy feliz y orgulloso de ser la persona que te acompaña cada día y puede ver tus logros.",
          "Me gustas mucho y me encanta tu compañía; me encantas tú, me encanta tu esencia, tu vibra, ese amor inmenso que tienes para darle al mundo entero y, a pesar de todo, no dejaré de amarte de la forma tan hermosa en que te amo. Doy todo lo que pueda y lo que no para que seas feliz.",
          "Te amo, te amo todos los días, a todas horas y en cada momento que implique estar contigo. Te amo enojada, te amo resentida, te amo engreída, te amo mimada; te amo hoy, te amé ayer y te amaré todos mis días si Diosito me lo permite.",
          "Te amo muchísimo, mi niña."
        ],
        firma: "Feliz Navidad • Tuyo por siempre ❤️🎄"
      }
    }
  }
};
