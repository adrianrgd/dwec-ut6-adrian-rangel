/**
 * Ejercicio 7 · Preguntas frecuentes en acordeón
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Un acordeón de preguntas. Pulsar una pregunta
 * muestra u oculta su respuesta, y se puede manejar con el teclado
 * (flechas arriba/abajo, Inicio y Fin).
 */
document.addEventListener("DOMContentLoaded", () => {
  const faq = document.getElementById("faq");
  const casillaSoloUna = document.getElementById("solo-una");

  // Todos los botones de pregunta, en orden. Array.from convierte la
  // lista del navegador en un array normal para poder usar indexOf.
  // Las preguntas no cambian, así que los buscamos una sola vez.
  const botones = Array.from(faq.querySelectorAll(".faq-boton"));

  /**
   * Abre o cierra una pregunta: cambia su aria-expanded y muestra
   * u oculta el panel de la respuesta.
   * @param {HTMLButtonElement} boton Botón de la pregunta.
   * @param {boolean} abrir true para abrirla, false para cerrarla.
   * @returns {void}
   */
  function establecer(boton, abrir) {
    // aria-expanded es texto: "true" o "false".
    boton.setAttribute("aria-expanded", String(abrir));

    // aria-controls guarda el id del panel de esta pregunta.
    const panel = document.getElementById(boton.getAttribute("aria-controls"));

    // hidden = true -> el panel no se ve (ni lo lee el lector de pantalla).
    panel.hidden = !abrir;
  }

  /**
   * Un solo manejador de click para todo el acordeón (delegación).
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function alHacerClic(e) {
    // Buscamos el botón de pregunta pulsado (o null si el clic fue en
    // otra parte, como en el texto de una respuesta).
    const boton = e.target.closest(".faq-boton");
    if (!boton) {
      return;
    }

    // Leemos el estado actual DESDE aria-expanded (no desde otra variable).
    const estabaAbierta = boton.getAttribute("aria-expanded") === "true";

    // Si vamos a ABRIR y la casilla «solo una» está marcada,
    // primero cerramos todas las demás.
    if (!estabaAbierta && casillaSoloUna.checked) {
      botones.forEach((otro) => {
        if (otro !== boton) {
          establecer(otro, false);
        }
      });
    }

    // Y por último alternamos la pulsada: si estaba abierta se cierra
    // y si estaba cerrada se abre.
    establecer(boton, !estabaAbierta);
  }

  /**
   * Un solo manejador de teclado para todo el acordeón.
   * Flecha abajo/arriba mueven el foco (de forma circular);
   * Inicio y Fin van a la primera y a la última pregunta.
   * Intro y espacio no hacen falta: un <button> ya reacciona a ellas
   * lanzando un click, que recoge alHacerClic.
   * @param {KeyboardEvent} e Evento keydown.
   * @returns {void}
   */
  function alPulsarTecla(e) {
    const boton = e.target.closest(".faq-boton");
    if (!boton) {
      return;
    }

    const posicion = botones.indexOf(boton); // en qué lugar de la lista está
    const total = botones.length;
    let destino; // posición a la que vamos a mover el foco

    if (e.key === "ArrowDown") {
      // El % (resto) hace que después de la última vuelva a la primera.
      destino = (posicion + 1) % total;
    } else if (e.key === "ArrowUp") {
      // Sumamos total antes del % para que desde la primera (0)
      // no salga -1 y vaya a la última.
      destino = (posicion - 1 + total) % total;
    } else if (e.key === "Home") {
      destino = 0;
    } else if (e.key === "End") {
      destino = total - 1;
    } else {
      return; // cualquier otra tecla no nos interesa
    }

    // Las flechas, Inicio y Fin harían scroll en la página;
    // lo cancelamos porque aquí las usamos para mover el foco.
    e.preventDefault();
    botones[destino].focus();
  }

  faq.addEventListener("click", alHacerClic);
  faq.addEventListener("keydown", alPulsarTecla);
});
