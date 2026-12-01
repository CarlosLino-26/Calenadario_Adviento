# 🎄 Guía Fácil — Cómo Actualizar y Publicar tu Calendario de Adviento

Esta carpeta contiene toda tu página web lista para funcionar. Fue organizada para que puedas subir fotos, videos y cartas **día a día (o por adelantado)** sin romper nada y usando **un solo link permanente** para tu novia.

---

## 📁 Cómo están organizadas las carpetas

```text
Calendario de adviento/
├── index.html              ← La página web principal (haz doble clic para verla en tu PC)
├── COMO_ACTUALIZAR.md      ← Esta guía
├── regalos/
│   ├── calendario.js       ← ⭐ EL ÚNICO ARCHIVO QUE EDITAS para agregar textos/fotos/videos/cartas
│   ├── dia-01/             ← Carpeta del día 1 (ya tiene su primera foto: foto.jpg)
│   ├── dia-02/             ← Aquí guardas la foto o video del día 2
│   ├── ...
│   └── dia-24/             ← Aquí guardas el regalo de Nochebuena
└── assets/                 ← Diseño, colores, animaciones e ilustraciones (no necesitas tocarlo)
```

---

## 🎁 Cómo agregar un regalo nuevo (en 2 pasos)

### Paso 1: Guarda tu archivo en la carpeta del día
Por ejemplo, para el **Día 2**, copia tu imagen dentro de `regalos/dia-02/` y ponle un nombre sencillo sin espacios ni tildes, como:
- `foto.jpg` (o `.png`, `.webp`)
- `video.mp4` (para videos cortos, idealmente menores a 25 MB para que carguen rápido en su celular)

### Paso 2: Edita `regalos/calendario.js`
Abre `regalos/calendario.js` con el Bloc de notas, VS Code o cualquier editor, busca el número del día y escribe el regalo. Puedes elegir cualquiera de estos formatos (¡o combinarlos en un mismo día!):

#### 1) Una foto con frase abajo
```js
2: {
  titulo: "Día 2 • Mi sonrisa favorita",
  foto: "regalos/dia-02/foto.jpg",
  frase: "Cada foto contigo es mi recuerdo favorito ❤️"
},
```

#### 2) Varias fotos juntas (carrusel deslizable)
```js
5: {
  titulo: "Día 5 • Pequeños momentos",
  fotos: [
    "regalos/dia-05/1.jpg",
    "regalos/dia-05/2.jpg",
    "regalos/dia-05/3.jpg"
  ],
  frase: "Tres momentos en los que fui el más feliz del mundo."
},
```

#### 3) Un video romántico
```js
4: {
  titulo: "Día 4 • Nuestro video",
  video: "regalos/dia-04/video.mp4",
  frase: "No puedo dejar de ver esto sin sonreír."
},
```

#### 4) Una carta romántica (se abre como sobre)
```js
3: {
  titulo: "Día 3 • Una cartita para ti",
  carta: {
    saludo: "Mi amor,",
    texto: [
      "Quería recordarte hoy lo mucho que iluminas mis días.",
      "Gracias por ser mi persona favorita en todo el mundo."
    ],
    firma: "Te amo infinitamente ❤️"
  }
},
```

#### 5) Combinar foto + carta + canción especial
```js
24: {
  titulo: "Día 24 • ¡Feliz Navidad, amor!",
  foto: "regalos/dia-24/navidad.jpg",
  frase: "El mejor regalo de esta Navidad eres tú.",
  carta: {
    saludo: "Feliz Nochebuena, mi vida,",
    texto: [
      "Llegamos al día 24 y cada día contigo es un regalo..."
    ],
    firma: "Para siempre tuyo ❤️"
  },
  cancion: {
    titulo: "Escucha nuestra canción",
    url: "https://open.spotify.com/..."
  }
}
```

> ⚠️ **Detalle importante:** Fíjate en poner una coma `,` al final de cada propiedad (excepto la última de cada bloque) y mantener las comillas `"..."`.

---

## 👀 Cómo probar los días futuros ANTES de que ella los vea

Normalmente, la página **bloquea automáticamente** los días futuros según la fecha real de diciembre (por ejemplo, el 1 de diciembre solo se puede abrir el Día 1; el 5 de diciembre se pueden abrir del 1 al 5, y así sucesivamente).

Para que **tú** puedas revisar tus fotos y cartas antes de que llegue el día:
- Agrega `?vista=previa` al final de la URL (ejemplo: `https://tu-link.com/?vista=previa` o al abrir `index.html?vista=previa`).
- También puedes simular una fecha exacta agregando `?fecha=2026-12-10` para ver exactamente lo que ella verá el 10 de diciembre.

**¡Comparte con ella solo el link normal (sin `?vista=previa`)!**

---

## 🌐 Cómo publicarlo en UN SOLO LINK gratis (y actualizarlo fácil)

La forma más sencilla y 100% gratis para tener **un único link permanente** que ella pueda abrir desde su celular es **GitHub Pages** o **Netlify**:

### Opción A: GitHub Pages (Recomendada — muy fácil de actualizar)
1. Crea una cuenta gratuita en [github.com](https://github.com).
2. Crea un nuevo repositorio llamado por ejemplo `calendario-adviento` (público).
3. Sube todos los archivos y carpetas de esta carpeta (puedes usar **GitHub Desktop** o arrastrar los archivos en GitHub).
4. En el repositorio, ve a **Settings → Pages → Branch: `main` (root) → Save**.
5. En 1 minuto tendrás tu link permanente, por ejemplo:
   `https://TU-USUARIO.github.io/calendario-adviento/`
6. **Cuando quieras agregar la foto del día siguiente:** solo subes la nueva foto a `regalos/dia-XX/` y actualizas `regalos/calendario.js` en GitHub. En 30–60 segundos, **el mismo link** ya tendrá el nuevo regalo listo (y bloqueado hasta su fecha).

### Opción B: Netlify (Arrastrar y soltar, aún más rápido)
1. Crea una cuenta gratuita en [netlify.com](https://www.netlify.com).
2. Entra a **Sites → Add new site → Deploy manually** y arrastra esta carpeta completa.
3. Netlify te dará un link permanente (puedes cambiarle el nombre en *Site settings → Change site name*, por ejemplo `adviento-para-ti.netlify.app`).
4. Para actualizar, ve a la pestaña **Deploys** y vuelve a arrastrar esta misma carpeta actualizada — **el link sigue siendo exactamente el mismo**.
