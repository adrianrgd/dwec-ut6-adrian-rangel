/**
 * Ejercicio 6 · Autoguardado de apuntes
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Cuenta las pulsaciones del cuadro de texto y
 * «guarda» los apuntes 800 ms después de que el usuario deje de escribir
 * (antirrebote / debounce). También hay un botón «Guardar ahora».
 */
document.addEventListener("DOMContentLoaded", () => {
  const apuntes = document.getElementById("apuntes");
  const botonGuardarYa = document.getElementById("guardar-ya");
  const numInput = document.getElementById("n-input");
  const numGuardados = document.getElementById("n-guardados");
  const estado = document.getElementById("estado");

  // Milisegundos que esperamos tras la última pulsación.
  const ESPERA = 800;

  let pulsaciones = 0; // cuántos eventos input ha habido
  let guardados = 0; // cuántas veces se ha guardado de verdad
  let textoGuardado = ""; // el último texto guardado (el «guardado» es esta variable)
  let temporizador = null; // id del setTimeout pendiente, para poder cancelarlo

  /**
   * «Guarda» los apuntes: copia el texto a la variable textoGuardado.
   * Si el texto es igual al último guardado, no cuenta como guardado.
   * @returns {void}
   */
  function guardar() {
    const texto = apuntes.value;

    // Si no ha cambiado nada desde el último guardado, no guardamos
    // otra vez (por ejemplo: escribir una letra y borrarla).
    if (texto === textoGuardado) {
      estado.textContent = "Sin cambios";
      return;
    }

    textoGuardado = texto;
    guardados++; // suma 1
    numGuardados.textContent = guardados;

    // toLocaleTimeString('es-ES') da la hora en formato HH:MM:SS.
    estado.textContent = `Guardado a las ${new Date().toLocaleTimeString("es-ES")}`;
  }

  /**
   * Se ejecuta en CADA cambio del texto. Solo hace cosas baratas
   * y programa el guardado para más tarde.
   * @returns {void}
   */
  function alEscribir() {
    // Barato: contar y avisar.
    pulsaciones++;
    numInput.textContent = pulsaciones;
    estado.textContent = "Cambios sin guardar…";

    // Antirrebote: cancelamos el guardado que estaba pendiente...
    clearTimeout(temporizador);
    // ...y programamos otro 800 ms desde AHORA. guardar va SIN paréntesis:
    // le pasamos la función para que la ejecute el temporizador más tarde.
    temporizador = setTimeout(guardar, ESPERA);
  }

  /**
   * Guarda inmediatamente y cancela el guardado pendiente.
   * @returns {void}
   */
  function guardarAhora() {
    // Si no cancelamos el temporizador, 800 ms después se intentaría
    // guardar otra vez. (Aquí no pasaría nada porque el texto sería el
    // mismo, pero es lo correcto: no dejar tareas pendientes inútiles.)
    clearTimeout(temporizador);
    guardar();
  }

  apuntes.addEventListener("input", alEscribir);
  botonGuardarYa.addEventListener("click", guardarAhora);
});
