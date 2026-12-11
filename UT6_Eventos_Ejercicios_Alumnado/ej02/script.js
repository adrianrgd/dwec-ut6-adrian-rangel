/**
 * Ejercicio 2 · Panel de eventos del lienzo
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Enseña en un panel qué eventos genera el usuario sobre un lienzo con
 * el raton, qué teclas pulsa y gestiona un formulario de búsqueda sin recargar la página.
 */
document.addEventListener("DOMContentLoaded", () => {
  const lienzo = document.getElementById("lienzo");
  const tipo = document.getElementById("tipo"); // último evento
  const posVentana = document.getElementById("ventana"); // posición en la ventana
  const posLienzo = document.getElementById("lienzo-pos"); // posición en el lienzo
  const tecla = document.getElementById("tecla"); // key / code
  const formBuscar = document.getElementById("buscar");
  const mensaje = document.getElementById("mensaje");

  /**
   * Al mover el ratón sobre el lienzo muestra el tipo de evento y
   * dos posiciones distintas.
   * @param {MouseEvent} e Evento mousemove.
   * @returns {void}
   */
  function alMoverRaton(e) {
    // e.type es el nombre del evento: aquí siempre 'mousemove'.
    tipo.textContent = e.type;

    // clientX/Y: posición respecto a la VENTANA del navegador.
    posVentana.textContent = `${e.clientX}, ${e.clientY}`;

    // offsetX/Y: posición respecto al PROPIO elemento (el lienzo).
    // Por eso en la esquina superior izquierda del lienzo sale cerca
    // de 0, 0 aunque en la ventana sean otros números.
    posLienzo.textContent = `${e.offsetX}, ${e.offsetY}`;
  }

  /**
   * El doble clic alterna (pone/quita) la clase «resaltado» del lienzo.
   * @param {MouseEvent} e Evento dblclick.
   * @returns {void}
   */
  function alDobleClic(e) {
    // Cambiamos el aspecto con una CLASE (el CSS ya está hecho),
    // no con estilos escritos a mano desde JavaScript.
    lienzo.classList.toggle("resaltado");
    tipo.textContent = e.type;
  }

  /**
   * Un clic normal no hace nada, pero si se pulsa con Alt lo anotamos.
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function alHacerClic(e) {
    // e.altKey vale true si la tecla Alt estaba pulsada durante el clic.
    if (e.altKey) {
      tipo.textContent = "Alt + clic";
    }
  }

  /**
   * Pone los cuatro datos del panel como al principio («—»).
   * @returns {void}
   */
  function limpiarPanel() {
    tipo.textContent = "—";
    posVentana.textContent = "—";
    posLienzo.textContent = "—";
    tecla.textContent = "—";
  }

  /**
   * Muestra la tecla pulsada. Escape limpia el panel.
   * @param {KeyboardEvent} e Evento keydown.
   * @returns {void}
   */
  function alPulsarTecla(e) {
    // Si el usuario está escribiendo en el buscador no queremos anotar cada letra ni que Escape borre el panel.
    if (e.target.tagName === "INPUT") {
      // e.target es el elemento que tenía el foco al pulsar la tecla.
      return;
    }

    if (e.key === "Escape") {
      limpiarPanel();
      return; // ya hemos terminado; no escribimos nada más
    }

    tipo.textContent = e.type;
    // key = la tecla "lógica" (la letra que sale: "a", "Enter").
    // code = la tecla "física" (la posición en el teclado: "KeyA").
    tecla.textContent = `${e.key} / ${e.code}`;
  }

  /**
   * Gestiona el envío del formulario de búsqueda sin recargar la página.
   * @param {SubmitEvent} e Evento submit.
   * @returns {void}
   */
  function alBuscar(e) {
    // Lo PRIMERO: la acción por defecto de un formulario es enviarse y
    // recargar la página. preventDefault() la cancela.
    e.preventDefault();

    // formBuscar.elements.q es el <input name="q">.
    // trim() quita los espacios del principio y del final («recortado»).
    const texto = formBuscar.elements.q.value.trim();

    if (texto === "") {
      mensaje.textContent = "Escribe algo para buscar.";
      return;
    }

    // textContent (nunca innerHTML) para que lo que escriba el usuario
    // se vea como texto y no se interprete como HTML.
    mensaje.textContent = `Buscarías: ${texto}`;
  }

  // Registrar eventos de ratón en el lienzo.
  lienzo.addEventListener("mousemove", alMoverRaton);
  lienzo.addEventListener("dblclick", alDobleClic);
  lienzo.addEventListener("click", alHacerClic);

  // Registrar eventos de teclado en el documento.
  document.addEventListener("keydown", alPulsarTecla);

  formBuscar.addEventListener("submit", alBuscar);
});
