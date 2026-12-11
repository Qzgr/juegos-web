(() => {
    let contextoAudio = null;
    let silenciado = false;

    const obtenerContexto = () => {
        if (!contextoAudio) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return null;
            contextoAudio = new AudioContext();
        }

        if (contextoAudio.state === 'suspended') {
            contextoAudio.resume();
        }

        return contextoAudio;
    };

    const reproducirTono = (frecuencia, duracion, tipo = 'sine', volumen = 0.08, retraso = 0) => {
        if (silenciado) return;

        const contexto = obtenerContexto();
        if (!contexto) return;

        const inicio = contexto.currentTime + retraso;
        const oscilador = contexto.createOscillator();
        const ganancia = contexto.createGain();

        oscilador.type = tipo;
        oscilador.frequency.setValueAtTime(frecuencia, inicio);
        ganancia.gain.setValueAtTime(volumen, inicio);
        ganancia.gain.exponentialRampToValueAtTime(0.001, inicio + duracion);

        oscilador.connect(ganancia);
        ganancia.connect(contexto.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + duracion);
    };

    const crearControlSonido = () => {
        if (document.querySelector('#controlSonido')) return;

        const boton = document.createElement('button');
        boton.id = 'controlSonido';
        boton.type = 'button';
        boton.textContent = '🔊 Sonido';
        boton.setAttribute('aria-label', 'Silenciar sonidos');
        Object.assign(boton.style, {
            position: 'fixed',
            right: '16px',
            bottom: '16px',
            zIndex: '1000',
            padding: '10px 14px',
            border: '0',
            borderRadius: '999px',
            cursor: 'pointer',
        });

        boton.addEventListener('click', () => {
            const estaSilenciado = window.GameSounds.alternarSilencio();
            boton.textContent = estaSilenciado ? '🔇 Silenciado' : '🔊 Sonido';
            boton.setAttribute('aria-label', estaSilenciado ? 'Activar sonidos' : 'Silenciar sonidos');
            if (!estaSilenciado) window.GameSounds.click();
        });

        document.body.appendChild(boton);
    };

    if (document.body) {
        crearControlSonido();
    } else {
        document.addEventListener('DOMContentLoaded', crearControlSonido);
    }

    window.GameSounds = {
        click: () => reproducirTono(420, 0.06, 'sine', 0.05),
        mover: () => reproducirTono(260, 0.035, 'square', 0.025),
        victoria: () => {
            reproducirTono(523.25, 0.12, 'triangle', 0.07, 0);
            reproducirTono(659.25, 0.12, 'triangle', 0.07, 0.12);
            reproducirTono(783.99, 0.18, 'triangle', 0.07, 0.24);
        },
        derrota: () => {
            reproducirTono(220, 0.16, 'sawtooth', 0.06, 0);
            reproducirTono(174.61, 0.22, 'sawtooth', 0.06, 0.16);
        },
        empate: () => {
            reproducirTono(330, 0.12, 'triangle', 0.05, 0);
            reproducirTono(330, 0.12, 'triangle', 0.05, 0.14);
        },
        comer: () => {
            reproducirTono(660, 0.08, 'square', 0.04, 0);
            reproducirTono(880, 0.1, 'square', 0.04, 0.08);
        },
        alternarSilencio: () => {
            silenciado = !silenciado;
            return silenciado;
        },
    };
})();
