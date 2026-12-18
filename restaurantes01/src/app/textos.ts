// Funciones para comparar textos (Tema 05)

// Clave para comparar: sin espacios y en minúsculas
export function clave(texto: string): string {
  return texto.trim().toLowerCase();
}

// Lista para un select: sin vacíos, sin repetidos y ordenada
export function distintos(textos: string[]): string[] {
  // Set quita las claves repetidas: «BILBAO» y «Bilbao» tienen la misma
  const claves = [...new Set(textos.map((t) => clave(t)))].filter((c) => c !== '');

  // En pantalla, el texto tal como está escrito en los datos
  return claves
    .map((c) => textos.find((t) => clave(t) === c) ?? c)
    .sort((a, b) => a.localeCompare(b));
}
