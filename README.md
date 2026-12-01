# The Trickster Magicians

Juego multijugador hecho en Unity: magos que lanzan hechizos **con la voz**. Cada jugador elige un héroe, le pone nombre a sus hechizos y, en el mapa, los grita para atacar mientras pelea por llenar la olla del centro con los ingredientes de su receta.

**Jugar:** https://cristhianvk-bit.github.io/TricksterMagicians/ (Chrome o Edge de computadora; permite el micrófono).

**App para Windows:** [descargas/TheTricksterMagicians_Windows.zip](descargas/TheTricksterMagicians_Windows.zip): descomprimir y abrir `The Trickster Magicians.exe`. La app y la web juegan en las mismas salas.

## Historia

Bajo una mesa de piedra de una vieja aldea del valle duerme un grimorio que solo despierta con la palabra «¡Ábrete!». Quien lo abre firma con su nombre y se convierte en uno de los **Trickster Magicians**, magos cuya magia vive en la voz. Cada luna, el grimorio convoca a cuatro magos al claro del bosque, donde una olla encantada hierve en el centro de una estrella de piedra: quien la llene primero con los ingredientes de su receta gana el favor del grimorio. Cada mago inventa los nombres de sus hechizos y los grita para atacar, entre hongos que explotan, cristales que devuelven conjuros, raíces gigantes, la oscuridad del santuario de la luna… y un dragón que cruza el cielo quemando todo.

## Equipo

| Integrante | Rol |
|---|---|
| **Lukas Llanos** | **Líder del proyecto** · Programación y diseño |
| Cristhian Pacsi | Programación y diseño |
| Chris Rojsa | Diseño y dirección de arte |
| Amara Quintele | Diseño y arte de personajes |
| Paul Chipana | Diseño de juego y niveles |

## Cómo se juega

1. En el lobby eliges tu héroe (Paladín, Pícaro, Dracónico, Mago, Goblin o Tussi).
2. Uno crea la sala y comparte el código; los demás se unen. Cada uno toca **LISTO** y el anfitrión toca **EMPEZAR**.
3. Cada mago escribe los nombres de sus hechizos.
4. En el mapa: junta los ingredientes de tu receta y llévalos a la olla. Di el nombre de un hechizo para lanzarlo (o teclas 1–4).

Controles: WASD o flechas para moverse · E suelta el ingrediente · 1–4 hechizos sin micrófono.

## Estructura

- `index.html`, `css/`, `js/`, `img/`: la página (portada, zona de juego, cómo se juega, héroes, mapa y equipo).
- `descargas/`: la app de Windows en .zip.
- `juego/`: el build Unity WebGL. Va comprimido con Gzip y «decompression fallback», así funciona en GitHub Pages.

El juego no se carga hasta que se aprieta **START**. El iframe permite el micrófono para el reconocimiento de voz del navegador.
