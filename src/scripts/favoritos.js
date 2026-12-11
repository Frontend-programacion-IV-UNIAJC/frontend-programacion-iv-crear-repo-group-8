// favoritos.js
// El "cajon" de favoritos: una lista de codigos de pais ("COL", "JPN"...)
// guardada en localStorage. La usan las tarjetas, el detalle y la pagina
// de Favoritos, asi todos leen y escriben en el mismo lugar.
 
const CLAVE = "destino-abierto:favoritos";
 
/** @returns {string[]} Codigos guardados en este navegador. */

export function leerFavoritos() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    // modo privado o texto danado: se sigue sin favoritos
    return [];
  }
}
 
/** @param {string[]} lista */
function guardarFavoritos(lista) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  } catch {
    // si el navegador no deja guardar, la pagina sigue funcionando
  }
  // Aviso propio: cualquier parte de la pagina puede escucharlo
  document.dispatchEvent(new CustomEvent("favoritos:cambio"));
}
 
/**
 * Agrega el pais si no estaba, o lo quita si ya estaba.
 * @param {string} id
 * @returns {boolean} true si quedo guardado
 */
export function alternarFavorito(id) {
  const lista = leerFavoritos();
  const yaEstaba = lista.includes(id);
  guardarFavoritos(yaEstaba ? lista.filter((x) => x !== id) : [...lista, id]);
  return !yaEstaba;
}
