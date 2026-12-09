/**
 * Ejercicio 1 · Marcador de baloncesto
 * Autor/a: Adrian Rangel
 * Qué hace este fichero: Controla un marcador de un partido de baloncesto.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Escribe aquí tu código. Comenta cada paso explicando POR QUÉ lo haces así.
  const puntos = { local: 0, visitante: 0 }; // Objeto para almacenar los puntos.
  let historial = []; // Array para almacenar el historial de puntos.
  const nombres = { local: "Local", visitante: "Visitante" }; // Nombres de los equipos.

  // Elementos del DOM
  const salidaLocal = document.getElementById("local");
  const salidaVisitante = document.getElementById("visitante");
  const cajaLocal = document.getElementById("equipo-local");
  const cajaVisitante = document.getElementById("equipo-visitante");
  const botonDeshacer = document.getElementById("deshacer");
  const botonReiniciar = document.getElementById("reiniciar");
  const aviso = document.getElementById("aviso");

  /**
   * Dibuja en pantalla lo que dice el estado: los puntos, quién gana
   * y si el botón «Deshacer» se puede usar.
   * @returns {void}
   */
  function pintar() {
    // Mostramos los puntos. textContent convierte el número a texto solo.
    salidaLocal.textContent = puntos.local;
    salidaVisitante.textContent = puntos.visitante;

    // toggle(clase, condicion): pone la clase si la condición es true
    // y la quita si es false. Si hay empate, ninguno de los dos "gana".
    cajaLocal.classList.toggle("gana", puntos.local > puntos.visitante);
    cajaVisitante.classList.toggle("gana", puntos.visitante > puntos.local);

    // Si no hay canastas guardadas no hay nada que deshacer,
    // así que el botón se deshabilita.
    botonDeshacer.disabled = historial.length === 0;
  }

  /**
   * Se ejecuta al pulsar cualquiera de los seis botones de puntos.
   * Lee de qué equipo es y cuántos puntos vale leyendo sus atributos data-*.
   * @param {MouseEvent} e Evento click.
   * @returns {void}
   */
  function sumarPuntos(e) {
    // currentTarget es el botón al que le hemos puesto el manejador.
    const boton = e.currentTarget;

    const equipo = boton.dataset.equipo; // 'local' o 'visitante'

    // Los data-* SIEMPRE son texto ("3", no 3). Si no lo convertimos
    // con Number, 0 + "3" daría "03" en lugar de 3.
    const cantidad = Number(boton.dataset.puntos);

    // Sumamos al equipo correcto.
    puntos[equipo] += cantidad;

    // Guardamos la canasta para poder deshacerla después.
    historial.push({ equipo: equipo, puntos: cantidad });

    // Avisamos en el <p id="aviso"> (tiene aria-live, así que un
    // lector de pantalla también lo anuncia).
    aviso.textContent = `${nombres[equipo]} suma ${cantidad} punto(s).`;

    pintar();
  }

  /**
   * Quita la última canasta anotada.
   * @returns {void}
   */
  function deshacer() {
    // pop() saca el ÚLTIMO elemento del array y nos lo devuelve.
    // Si el array está vacío devuelve undefined.
    const ultima = historial.pop();

    // Por seguridad: si no había nada, no hacemos nada.
    // El botón ya estará deshabilitado, pero así evitamos errores.
    if (!ultima) {
      return;
    }

    // Restamos exactamente lo que se había sumado.
    puntos[ultima.equipo] -= ultima.puntos;

    aviso.textContent = `Se deshace la canasta de ${ultima.puntos} de ${nombres[ultima.equipo]}.`;

    pintar();
  }

  /**
   * Pone el marcador y el historial a cero.
   * @returns {void}
   */
  function reiniciar() {
    puntos.local = 0;
    puntos.visitante = 0;
    historial = []; // array nuevo y vacío
    aviso.textContent = "Partido reiniciado.";
    pintar();
  }

  // Usamos querySelectorAll para seleccionar todos los botones que tengan el atributo data-puntos.
  // Luego usamos forEach para recorrer cada botón y añadirle un event listener para el evento click.
  document.querySelectorAll("[data-puntos]").forEach((boton) => {
    boton.addEventListener("click", sumarPuntos);
  });

  botonDeshacer.addEventListener("click", deshacer);
  botonReiniciar.addEventListener("click", reiniciar);

  // Al cargar la página pintamos una vez para que «Deshacer» empiece deshabilitado (el historial está vacío).
  pintar();
});
