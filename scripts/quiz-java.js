(() => {
    const preguntas = [
        {
            texto: "¿Qué palabra clave se usa para crear una clase en Java?",
            opciones: ["class", "object", "struct", "define"],
            correcta: 0,
        },
        {
            texto: "¿Qué método representa el punto de entrada de una aplicación Java?",
            opciones: ["start()", "main()", "run()", "init()"],
            correcta: 1,
        },
        {
            texto: "¿Qué tipo almacena texto en Java?",
            opciones: ["Text", "char", "String", "word"],
            correcta: 2,
        },
        {
            texto: "¿Cuál es el operador utilizado para comparar igualdad?",
            opciones: ["=", "==", "=>", "!="],
            correcta: 1,
        },
        {
            texto: "¿Qué palabra clave indica que un valor no puede cambiar?",
            opciones: ["static", "private", "final", "new"],
            correcta: 2,
        },
        {
            texto: "¿Qué estructura permite repetir código varias veces?",
            opciones: ["if", "switch", "for", "return"],
            correcta: 2,
        },
        {
            texto: "¿Qué palabra clave crea un objeto a partir de una clase?",
            opciones: ["create", "new", "make", "object"],
            correcta: 1,
        },
        {
            texto: "¿Qué clase se utiliza normalmente para leer datos desde la consola?",
            opciones: ["ArrayList", "Scanner", "System", "Random"],
            correcta: 1,
        },
    ];

    const contador = document.querySelector("#contadorQuiz");
    const puntaje = document.querySelector("#puntajeQuiz");
    const textoPregunta = document.querySelector("#textoPregunta");
    const opciones = document.querySelector("#opcionesQuiz");
    const feedback = document.querySelector("#feedbackQuiz");
    const siguiente = document.querySelector("#siguienteQuiz");
    const preguntaContenedor = document.querySelector("#quizPregunta");
    const quizFinal = document.querySelector("#quizFinal");
    const resultadoFinal = document.querySelector("#resultadoFinal");
    const reiniciar = document.querySelector("#reiniciarQuiz");

    let indiceActual = 0;
    let puntajeActual = 0;

    function mostrarPregunta() {
        const pregunta = preguntas[indiceActual];
        contador.textContent = `Pregunta ${indiceActual + 1} de ${preguntas.length}`;
        puntaje.textContent = `Puntos: ${puntajeActual}`;
        textoPregunta.textContent = pregunta.texto;
        feedback.textContent = "";
        siguiente.hidden = true;
        opciones.replaceChildren();

        pregunta.opciones.forEach((texto, indice) => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "quiz-opcion";
            boton.textContent = texto;
            boton.addEventListener("click", () => responder(indice, boton));
            opciones.appendChild(boton);
        });
    }

    function responder(indiceSeleccionado, botonSeleccionado) {
        const pregunta = preguntas[indiceActual];
        const botones = Array.from(opciones.querySelectorAll("button"));

        botones.forEach((boton) => {
            boton.disabled = true;
        });

        if (indiceSeleccionado === pregunta.correcta) {
            puntajeActual += 1;
            botonSeleccionado.classList.add("correcta");
            feedback.textContent = "¡Respuesta correcta!";
            window.GameSounds?.victoria();
        } else {
            botones[pregunta.correcta].classList.add("correcta");
            botonSeleccionado.classList.add("incorrecta");
            feedback.textContent = "Respuesta incorrecta.";
            window.GameSounds?.derrota();
        }

        puntaje.textContent = `Puntos: ${puntajeActual}`;
        siguiente.hidden = false;
        siguiente.textContent = indiceActual === preguntas.length - 1
            ? "Ver resultado"
            : "Siguiente pregunta";
    }

    function terminarQuiz() {
        preguntaContenedor.hidden = true;
        quizFinal.hidden = false;
        contador.textContent = `${preguntas.length} preguntas completadas`;
        puntaje.textContent = `Puntos: ${puntajeActual}`;

        const mensaje = puntajeActual === preguntas.length
            ? "¡Puntuación perfecta!"
            : puntajeActual >= 6
                ? "¡Muy buen resultado!"
                : "Sigue practicando, cada intento mejora tus conocimientos.";
        resultadoFinal.textContent = `${mensaje} Obtuviste ${puntajeActual} de ${preguntas.length} puntos.`;
    }

    siguiente.addEventListener("click", () => {
        window.GameSounds?.click();
        if (indiceActual === preguntas.length - 1) {
            terminarQuiz();
        } else {
            indiceActual += 1;
            mostrarPregunta();
        }
    });

    reiniciar.addEventListener("click", () => {
        window.GameSounds?.click();
        indiceActual = 0;
        puntajeActual = 0;
        quizFinal.hidden = true;
        preguntaContenedor.hidden = false;
        mostrarPregunta();
    });

    mostrarPregunta();
})();
