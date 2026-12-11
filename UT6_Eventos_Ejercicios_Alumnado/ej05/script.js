/**
 * Ejercicio 5 · Películas favoritas
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Una lista de películas donde cada una tiene tres
 * botones (Favorita, Subir, Quitar) y un formulario para añadir más.
 */
document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("peliculas");
  const formulario = document.getElementById("form-peli");
  const campoTitulo = document.getElementById("titulo");
  const contadorFavoritas = document.getElementById("favoritas");

  /**
   * Cuenta las películas que tienen la clase «fav» y escribe el total.
   * @returns {void}
   */
  function actualizarContador() {
    contadorFavoritas.textContent = lista.querySelectorAll("li.fav").length;
  }

  /**
   * Crea un botón de los de la fila, con el mismo formato que los del HTML.
   * @param {string} accion Valor de data-accion: 'favorita', 'subir' o 'quitar'.
   * @param {string} texto Lo que se ve dentro del botón.
   * @param {string} [etiqueta] aria-label para los botones que solo tienen un símbolo.
   * @returns {HTMLButtonElement}
   */
  function crearBoton(accion, texto, etiqueta) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.accion = accion; // equivale a data-accion="..." en el HTML

    if (accion === "favorita") {
      // Este botón es de tipo «activado/desactivado»: aria-pressed
      // informa de su estado a los lectores de pantalla.
      boton.textContent = texto;
      boton.setAttribute("aria-pressed", "false");
    } else {
      // Un botón con solo un símbolo (↑, ✕) necesita un nombre claro
      // para quien usa lector de pantalla: eso es el aria-label.
      boton.setAttribute("aria-label", etiqueta);
      const simbolo = document.createElement("span");
      simbolo.setAttribute("aria-hidden", "true"); // el lector lee el aria-label, no el símbolo
      simbolo.textContent = texto;
      boton.append(simbolo);
    }
    return boton;
  }

  /**
   * Crea una fila <li> nueva con el título y sus tres botones.
   * @param {string} titulo Nombre de la película.
   * @returns {HTMLLIElement}
   */
  function crearFila(titulo) {
    const fila = document.createElement("li");

    const nombre = document.createElement("span");
    nombre.textContent = titulo; // textContent: el título es del usuario, nunca innerHTML

    fila.append(
      nombre,
      crearBoton("favorita", "Favorita"),
      crearBoton("subir", "↑", `Subir ${titulo}`),
      crearBoton("quitar", "✕", `Quitar ${titulo}`),
    );
    return fila;
  }

  /**
   * ÚNICO manejador de clic de la lista (delegación). Sirve para las
   * películas que ya estaban y para las que se añadan después.
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function alHacerClicEnLista(e) {
    // e.target puede ser el símbolo <span> de dentro del botón.
    // closest sube hasta encontrar el botón con data-accion,
    // así funciona aunque se pulse justo sobre la flecha.
    const boton = e.target.closest("[data-accion]");

    // Si el clic no fue en un botón (por ejemplo en el título),
    // o el botón no es de esta lista, no hacemos nada.
    if (!boton || !lista.contains(boton)) {
      return;
    }

    // La fila (<li>) a la que pertenece ese botón.
    const fila = boton.closest("li");

    // Según el data-accion del botón, hacemos una cosa u otra.
    const accion = boton.dataset.accion;

    if (accion === "favorita") {
      // toggle devuelve true si ha PUESTO la clase y false si la ha QUITADO.
      const esFavorita = fila.classList.toggle("fav");
      // Mantenemos aria-pressed igual que el estado visual.
      boton.setAttribute("aria-pressed", String(esFavorita));
      actualizarContador();
    }

    if (accion === "subir") {
      // La fila que está justo encima (null si ésta es la primera).
      const anterior = fila.previousElementSibling;
      if (anterior) {
        anterior.before(fila); // colocamos nuestra fila ANTES de la anterior
      }
      // Al mover un elemento en el DOM el navegador puede quitarle el
      // foco; se lo devolvemos para que quien usa teclado no se pierda.
      boton.focus();
    }

    if (accion === "quitar") {
      fila.remove();
      actualizarContador(); // por si la película quitada era favorita
    }
  }

  /**
   * Añade una película nueva a la lista.
   * @param {SubmitEvent} e Evento submit.
   * @returns {void}
   */
  function alAnadir(e) {
    e.preventDefault(); // que no se recargue la página

    const titulo = campoTitulo.value.trim();
    if (titulo === "") {
      campoTitulo.focus();
      return;
    }

    // No registramos ningún evento en la fila nueva:
    // el manejador de la lista ya la cubre (esa es la gracia de delegar).
    lista.append(crearFila(titulo));

    campoTitulo.value = "";
    campoTitulo.focus(); // listo para escribir otra
  }

  // Registrar los eventos
  lista.addEventListener("click", alHacerClicEnLista);
  formulario.addEventListener("submit", alAnadir);

  // Dejamos el contador bien desde el principio.
  actualizarContador();
});
