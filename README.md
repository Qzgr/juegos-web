# Juegos web Java

Portal escolar de minijuegos creado con HTML, CSS y JavaScript. No requiere
instalar dependencias ni ejecutar un proceso de compilación.

## Juegos

- **Piedra, papel o tijera:** juega rondas contra la computadora y lleva el
  marcador.
- **Gato:** partida para dos jugadores en un tablero de 3 × 3.
- **Viborita (Snake):** come frutas, evita chocar y trata de superar tu puntaje.
- **Reto de Java:** responde 8 preguntas básicas de Java y consigue la mejor
  puntuación.

## Cómo ejecutar

Abre `index.html` en un navegador y selecciona un juego desde el catálogo.
También puedes abrir directamente cualquiera de las páginas dentro de `HTML/`.

## Controles de Viborita

- Usa las flechas del teclado o las teclas **W**, **A**, **S** y **D** para
  cambiar de dirección.
- También puedes usar los botones de dirección en pantalla.
- Pulsa **Iniciar juego** para comenzar o pausar; **Reiniciar** inicia una
  partida nueva.

## Controles y opciones

- En el **Reto de Java**, selecciona una de las cuatro respuestas y avanza
  hasta obtener el resultado final.
- Todas las páginas incluyen efectos de sonido que pueden activarse o
  silenciarse desde el control ubicado en la esquina inferior derecha.
- El diseño es adaptable a pantallas pequeñas y cuenta con navegación para
  volver al catálogo desde cada juego.

## Estructura del proyecto

```text
.
├── index.html             # Página principal y catálogo
├── HTML/
│   ├── ppt.html           # Piedra, papel o tijera
│   ├── gato.html          # Gato
│   ├── vibora.html        # Viborita
│   └── quiz-java.html     # Reto de preguntas de Java
├── scripts/               # Lógica de los juegos
├── styles/
│   ├── styles.css         # Estilos compartidos y del portal
│   ├── gato.css           # Estilos de Gato
│   ├── ppt.css            # Estilos de Piedra, papel o tijera
│   ├── vibora.css         # Estilos de Viborita
│   └── quiz-java.css      # Estilos del reto de Java
└── assets/images/         # Imágenes y recursos visuales
```
