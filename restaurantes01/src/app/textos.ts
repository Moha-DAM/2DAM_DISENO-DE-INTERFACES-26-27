// Funciones auxiliares para comparar textos (Tema 05: normalizar textos).

// Clave para comparar: sin espacios al principio y al final, y en minúsculas.
// clave(' BIZKAIA ') → 'bizkaia'
export function clave(texto: string): string {
  return texto.trim().toLowerCase();
}

// ¿Es el mismo texto? En minúsculas y «por contenido» (si uno contiene al otro).
// mismoTexto('Gipuzkoa Gipuzkoa', 'gipuzkoa') → true
export function mismoTexto(a: string, b: string): boolean {
  const x = clave(a);
  const y = clave(b);
  if (x === '' || y === '') {
    return false; // un texto vacío no es igual a ninguno
  }
  return x.includes(y) || y.includes(x);
}

// Lista sin repetidos y ordenada (para los select).
// - porContenido = false: iguales si la clave es la misma (BILBAO = Bilbao).
// - porContenido = true: iguales si uno contiene al otro (para los territorios).
// Si hay dos formas de escribir lo mismo, nos quedamos con la que no está
// toda en MAYÚSCULAS y es más corta: «Bizkaia» y no «BIZKAIA».
export function distintos(textos: string[], porContenido = false): string[] {
  const resultado: string[] = [];

  for (const t of textos) {
    const texto = t.trim();
    if (texto === '') {
      continue; // los vacíos no van al select
    }

    const i = resultado.findIndex((r) =>
      porContenido ? mismoTexto(r, texto) : clave(r) === clave(texto)
    );

    if (i === -1) {
      resultado.push(texto); // es nuevo
    } else if (resultado[i] === resultado[i].toUpperCase() || texto.length < resultado[i].length) {
      resultado[i] = texto; // esta forma es mejor que la guardada
    }
  }

  // sort() con localeCompare: orden alfabético con tildes
  return resultado.sort((a, b) => a.localeCompare(b));
}
