/**
 * Ejercicio 4 · Reserva de mesa
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Gestiona un formulario de reserva con varios tipos de eventos para cada necesidad del usuario.
 */
document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("form-reserva");
  const campoNombre = document.getElementById("nombre");
  const contador = document.getElementById("contador");
  const selectPersonas = document.getElementById("personas");
  const infoMesa = document.getElementById("info-mesa");
  const campoComentario = document.getElementById("comentario");
  const listaReservas = document.getElementById("reservas");

  // A partir de cuántas letras el contador se pone en rojo.
  const LIMITE_AVISO = 35;

  // Las separamos de los manejadores porque las necesitamos en DOS sitios:
  // al escribir/cambiar y después de form.reset() (que vacía los campos
  // pero NO dispara los eventos input ni change).

  /**
   * Actualiza el contador de letras del nombre y lo pone en rojo
   * (clase «limite») si llega a 35 o más.
   * @returns {void}
   */
  function actualizarContador() {
    const letras = campoNombre.value.length;
    contador.textContent = letras;
    contador.classList.toggle("limite", letras >= LIMITE_AVISO);
  }

  /**
   * Actualiza el texto «Mesa para N» según el desplegable.
   * @returns {void}
   */
  function actualizarMesa() {
    infoMesa.textContent = `Mesa para ${selectPersonas.value}`;
  }

  /**
   * Resalta el grupo (div.grupo) del campo que recibe el foco.
   * @param {FocusEvent} e Evento focusin.
   * @returns {void}
   */
  function alRecibirFoco(e) {
    // focusin SÍ burbujea (focus no), por eso basta UN manejador en el
    // formulario para todos los campos.
    // closest sube desde el campo hasta encontrar su div.grupo.
    const grupo = e.target.closest(".grupo");

    // El botón «Reservar» no está dentro de ningún grupo:
    // closest devuelve null y hay que comprobarlo para no dar error.
    if (grupo) {
      grupo.classList.add("activo");
    }
  }

  /**
   * Quita el resaltado cuando el campo pierde el foco.
   * @param {FocusEvent} e Evento focusout.
   * @returns {void}
   */
  function alPerderFoco(e) {
    const grupo = e.target.closest(".grupo");
    if (grupo) {
      grupo.classList.remove("activo");
    }
  }

  /**
   * Con Escape dentro de los comentarios, los vacía.
   * @param {KeyboardEvent} e Evento keydown.
   * @returns {void}
   */
  function alPulsarTecla(e) {
    if (e.key === "Escape") {
      campoComentario.value = "";
    }
  }

  /**
   * Valida y añade la reserva a la lista.
   * @param {SubmitEvent} e Evento submit.
   * @returns {void}
   */
  function alEnviar(e) {
    // Lo primero en un submit: evitar que el navegador recargue la página.
    e.preventDefault();

    const nombre = campoNombre.value.trim();
    const comentario = campoComentario.value.trim();

    // Si no hay nombre: no reservamos y devolvemos el foco al campo
    // para que el usuario sepa dónde tiene que escribir.
    if (nombre === "") {
      campoNombre.focus();
      return;
    }

    // Montamos el texto «[N pers.] Nombre — comentario».
    // Si no hay comentario, no ponemos la raya.
    let texto = `[${selectPersonas.value} pers.] ${nombre}`;
    if (comentario !== "") {
      texto += ` — ${comentario}`;
    }

    // textContent: si escriben <b> se verá literalmente «<b>»
    // y no se pondrá en negrita (así evitamos inyectar HTML).
    const reserva = document.createElement("li");
    reserva.textContent = texto;
    listaReservas.append(reserva);

    // Vaciamos el formulario y volvemos a pintar contador y mesa,
    // porque reset() no dispara input ni change.
    formulario.reset();
    actualizarContador();
    actualizarMesa();
  }

  // Registrar los eventos
  campoNombre.addEventListener("input", actualizarContador); // en cada tecla
  selectPersonas.addEventListener("change", actualizarMesa); // al confirmar la elección
  campoComentario.addEventListener("keydown", alPulsarTecla);
  formulario.addEventListener("focusin", alRecibirFoco);
  formulario.addEventListener("focusout", alPerderFoco);
  formulario.addEventListener("submit", alEnviar); // siempre en el <form>
});
