# Documentación · restaurantes01

**Autores:** Mohammed Aouragh y Rodny Bryan Guerrero

## Cómo arrancar el proyecto

Hacen falta dos terminales abiertas a la vez:

```bash
# Solo la primera vez (el zip no lleva node_modules)
npm install

# Terminal 1: los datos, en la carpeta public (puerto 3000)
cd public
npx json-server restaurantes.json

# Terminal 2: la aplicación, en la carpeta restaurantes01 (puerto 4200)
ng serve
```

Después, abrir http://localhost:4200/. Más detalles en [README.md](README.md).

## Preguntas del enunciado

**Paso 1. ¿Cuántos restaurantes son? ¿Qué ha cambiado en el archivo y por qué?**
`/locations` devuelve 712 restaurantes (el enunciado dice 711: los datos se han actualizado).
El archivo de Open Data Euskadi es directamente un array: `[ {...}, {...} ]`. El nuestro es un objeto con
ese array dentro: `{ "locations": [ {...}, {...} ] }`. json-server lo necesita así porque cada clave del objeto se convierte en una ruta: la clave `locations` es la ruta `/locations`.

**Paso 2. ¿Qué problema tiene que el JSON esté en `public/`?**
`ng build` copia todo lo que hay en `public/` a `dist/`, también `restaurantes.json` (1,4 MB, más que toda la
aplicación). Ocupa sitio, cualquiera puede descargarlo y los datos quedan fijos hasta el siguiente build.

**Paso 3. ¿Están todos los campos?**
Sí. Comparamos la interfaz con el JSON de http://localhost:3000/locations: tiene todos los campos de un restaurante y
también `id`, que añade json-server. Como la versión gratuita de quicktype solo procesa una parte del JSON, no podía
saber si faltaba algún campo en otros restaurantes; por eso lo comprobamos a mano.

**Paso 3. ¿Tienen todos los restaurantes todos los campos? ¿Cómo se indica en una interfaz?**
No: 13 no tienen `phone` y 7 no tienen `address` (el campo no existe, no está vacío). En la interfaz se indica con `?`
después del nombre (campo opcional): `phone?: string;` y `address?: string;`.
También hemos cambiado a `string` los tipos cerrados que creó quicktype, por ejemplo el de `territory`.

**Paso 5. ¿`locality` o `municipality`?**
`municipality`. `locality` está vacío en 173 restaurantes y a veces es un barrio (Igeldo, Elexalde).
`municipality` solo está vacío en uno (Uriarte).

## Qué hemos hecho en cada paso
**Paso 0. Proyecto.** `ng new` con CSS y sin SSR, `provideHttpClient()` en `app.config.ts` y Bootstrap 5.3 con npm.

**Paso 4. Servicio.** Dos métodos que devuelven un Observable. La petición se envía al hacer `subscribe()`.

```ts
todos(): Observable<Restaurante[]> {
  return this.http.get<Restaurante[]>(this.API_URL);
}

uno(id: string): Observable<Restaurante> {
  return this.http.get<Restaurante>(`${this.API_URL}/${id}`);
}
```

**Paso 5. Lista.** Los datos están en un signal. Lo que se ve en la tabla es un `computed()`, y el número es
`filtrados().length`. `clave()` quita los espacios y pasa a minúsculas.

```ts
const lista = this.delTerritorio().filter(
  (r) =>
    clave(r.municipality).includes(texto) &&
    (muni === '' || clave(r.municipality) === muni)
);
```

**Paso 6. Detalle.** Ruta `detalle/:id`. El id llega en `id = input.required<string>()`. Si falta un dato, un guion:
`{{ r.phone || '—' }}`. F5 funciona porque se vuelve a pedir `uno(id)` con el id de la URL.

**Paso 7. Paginación.** Pipe `paginate` en el `@for`. Al cambiar un filtro, `pagina.set(1)`.

```html
@for (r of filtrados() | paginate: { itemsPerPage: porPagina, currentPage: pagina() }; track r.id) {
```

**Paso 8. Municipios sin repetir.**

**¿«BILBAO» y «Bilbao» son uno o dos?** Son **uno**: el mismo municipio escrito de dos formas (también pasa con
«LIZARTZA» y «Lizartza»). Con `new Set()` directamente saldrían dos, porque Set distingue mayúsculas. Por eso
aplicamos antes `clave()` (sin espacios y en minúsculas) y usamos `new Set()` sobre las claves.

```ts
const claves = [...new Set(textos.map((t) => clave(t)))].filter((c) => c !== '');
return claves
  .map((c) => textos.find((t) => clave(t) === c) ?? c)
  .sort((a, b) => a.localeCompare(b));
```

**Paso 9. Select encadenados.** Los municipios salen de los restaurantes del territorio elegido. Los territorios se
comparan en minúsculas y por contenido: solo hay un Bizkaia y un Gipuzkoa.

En nuestro archivo, los territorios están así (el enunciado tiene números algo distintos porque los datos se han
actualizado):

| En los datos | Cuántos restaurantes | En el select |
| --- | --- | --- |
| Bizkaia / BIZKAIA | 207 / 1 | Bizkaia (208) |
| Gipuzkoa / GIPUZKOA | 338 / 1 | Gipuzkoa (339) |
| Araba/Álava | 164 | Araba/Álava |
| (vacío) | 1 | — |

```ts
cambiarTerritorio(t: string): void {
  this.territorio.set(t);
  this.municipio.set('');
  this.pagina.set(1);
  this.guardar();
}
```

**Paso 10. Web.** `window.open(web, '_blank', 'noopener')`. El botón solo sale si hay web: `@if (r.web)`.

**Paso 11. Google Maps.** El enunciado deja usar las coordenadas o la dirección. Con las coordenadas, Maps
enseña un punto sin nombre; con el nombre y la dirección, abre la ficha del restaurante. `encodeURIComponent()`
prepara los espacios, las tildes y las barras para la URL. Si no hay coordenadas, no hay botón.

```ts
const lugar = `${r.documentName} ${r.address ?? ''} ${r.municipality}`;
const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`;
window.open(url, '_blank', 'noopener');
```

**Paso 12. Al azar.** Un restaurante del territorio elegido o, si no hay ninguno, de toda Euskadi.

**¿Cómo obtener un número entero entre 0 y `lista.length - 1`?** `Math.random()` da un número entre 0 y 1 (sin el 1).
Multiplicado por `lista.length`, da un número entre 0 y `lista.length` (sin llegar). `Math.floor()` quita los
decimales: queda un entero entre 0 y `lista.length - 1`, y todas las posiciones tienen la misma probabilidad.
Por ejemplo, con 10 restaurantes: 0,73 × 10 = 7,3 → `Math.floor()` → 7.

```ts
const i = Math.floor(Math.random() * lista.length); // de 0 a length - 1
this.router.navigate(['/detalle', lista[i].id]);
```

**Aportaciones personales.** Están en [README.md](README.md).

## Comprobaciones

| Lo que pide el enunciado | Resultado |
| --- | --- |
| En la consola: restaurantes cargados | 712 (el enunciado dice 711: datos actualizados) |
| Al inicio, todos paginados; el número cambia con los filtros | 712, 10 por página |
| «getxo» con mayúsculas o minúsculas | 19 restaurantes, todos de Getxo |
| Solo tres territorios; con Bizkaia, sus restaurantes y municipios | 208 restaurantes (el enunciado dice 212), solo municipios de Bizkaia |
| Al cambiar un filtro, se vuelve a la página 1 | Sí |
| F5 en el detalle; el logo vuelve al inicio | Sí |
| Web y mapa en una pestaña nueva; no salen sin datos | Sí |
| El azar respeta el territorio | Sí |

## Resumen para el examen
- **HttpClient**: `provideHttpClient()` en `app.config.ts`, `inject(HttpClient)` en el servicio, `subscribe({ next, error })` en el componente.

- **Zoneless**: los datos se guardan en un `signal`; con una propiedad normal la pantalla no se actualiza.

- **`computed()`**: para filtrar y ordenar. Se recalcula solo cuando cambia un signal que usa.
- **Tres estados**: cargando, error y datos, con `@if` / `@else if` / `@else`.
- **Rutas**: `detalle/:id`, `[routerLink]="['/detalle', r.id]"`, `input.required()` y `**` siempre la última.
- **Comparar textos**: `trim()`, `toLowerCase()` e `includes()`.
- **Sin repetir y ordenado**: `new Set()` y `sort((a, b) => a.localeCompare(b))`.
- **Paginación**: pipe `paginate`, `<pagination-controls>` y volver a la página 1 al filtrar.
- **localStorage**: solo guarda texto: `JSON.stringify()` para guardar y `JSON.parse()` para leer.
- **json-server**: los id cambian en cada reinicio, así que no se guardan.
