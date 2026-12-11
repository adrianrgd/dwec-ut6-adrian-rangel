/**
 * Ejercicio 3 · El recorrido en un menú
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Enseña POR DÓNDE pasa un clic. Un clic en el
 * enlace recorre enlace → item → lista → menu (burbujeo). Cada elemento
 * anota su paso en un registro. Dos casillas permiten ver la fase de
 * captura y cortar el recorrido con stopPropagation().
 */
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu");
  const casillaCaptura = document.getElementById("capturar");
  const casillaParar = document.getElementById("parar");
  const botonLimpiar = document.getElementById("limpiar");
  const registro = document.getElementById("registro");
  const nombresFase = { 1: "captura", 2: "objetivo", 3: "burbujeo" };

  /**
   * Añade una línea al final del registro.
   * @param {string} texto Lo que se quiere anotar.
   * @returns {void}
   */
  function anotar(texto) {
    const linea = document.createElement("li");
    linea.textContent = texto; // textContent: es texto, no HTML
    registro.append(linea);
  }

  /**
   * Construye la frase del registro para un evento: quién tiene el
   * manejador (currentTarget), dónde se hizo el clic (target) y en qué
   * fase estaba el evento (eventPhase).
   * @param {Event} e Evento que se está procesando.
   * @returns {string}
   */
  function describir(e) {
    return `currentTarget: ${e.currentTarget.id} · target: ${e.target.id} · fase: ${e.eventPhase} (${nombresFase[e.eventPhase]})`;
  }

  /**
   * Manejador de click en BURBUJEO. Se usa para los cuatro elementos
   * (enlace, item, lista y menu); según quién sea currentTarget hace
   * algo extra.
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function alHacerClic(e) {
    anotar(describir(e));

    // currentTarget = el elemento DONDE está puesto este manejador.
    // (target, en cambio, sería siempre donde se hizo clic de verdad.)
    const quien = e.currentTarget.id;

    // El enlace: evitamos que el navegador salga de la página.
    if (quien === "enlace") {
      e.preventDefault();
    }

    // El item: si la casilla está marcada, cortamos el recorrido.
    // Así lista y menu (que están más arriba) ya no se enteran.
    if (quien === "item" && casillaParar.checked) {
      e.stopPropagation();
      anotar("stopPropagation() en item: el clic no sube más");
    }
  }

  /**
   * Manejador de click en CAPTURA, solo para menu.
   * Siempre está registrado, pero solo anota si la casilla está marcada
   * (más fácil que registrarlo y quitarlo cada vez que se marca).
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function alCapturarClic(e) {
    if (!casillaCaptura.checked) {
      return; // casilla sin marcar: no hacemos nada
    }
    anotar(describir(e));
  }

  /**
   * Vacía el registro.
   * @returns {void}
   */
  function limpiar() {
    registro.textContent = "";
  }

  // Bucle sobre los cuatro ids para no repetir cuatro veces lo mismo.
  ["enlace", "item", "lista", "menu"].forEach((id) => {
    document.getElementById(id).addEventListener("click", alHacerClic);
  });

  // { capture: true } = escuchar en la fase de CAPTURA, que ocurre
  // antes que el burbujeo. Por eso, con la casilla marcada, la línea de
  // menu sale la primera.
  menu.addEventListener("click", alCapturarClic, { capture: true });

  botonLimpiar.addEventListener("click", limpiar);
});
