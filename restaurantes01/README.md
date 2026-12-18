# restaurantes01 · Txotx

**Autores:** Mohammed Aouragh y Rodny Bryan Guerrero

Reto de los restaurantes de Euskadi (Desarrollo de interfaces, 2.º DAM).
Angular 22, Bootstrap 5.3 (npm), ngx-pagination y json-server.

## Cómo arrancar el proyecto

Hacen falta dos terminales: una para json-server (los datos) y otra para Angular.

1. Instalar las dependencias (solo la primera vez, porque el zip no lleva `node_modules`):

   ```bash
   npm install
   ```

2. Terminal 1, los datos con json-server (puerto 3000):

   ```bash
   cd public
   npx json-server restaurantes.json
   ```

   Comprobar: http://localhost:3000/locations devuelve 712 restaurantes.

3. Terminal 2, la aplicación (puerto 4200):

   ```bash
   ng serve
   ```

   Abrir http://localhost:4200/

Si json-server no está arrancado, la página de inicio muestra el mensaje
«No hemos podido cargar los restaurantes».

Los pasos, las respuestas a las preguntas y el resumen para el examen están en [DOCUMENTACION.md](DOCUMENTACION.md).

## Estructura

| Archivo | Qué hace |
| --- | --- |
| `src/app/interfaces/restaurante.ts` | Interfaz `Restaurante` (quicktype, corregida a mano) |
| `src/app/services/restaurantes.ts` | Servicio `Restaurantes`: `todos()` y `uno(id)` |
| `src/app/textos.ts` | Funciones para comparar textos (`clave`, `distintos`) |
| `src/app/restaurante-lista/` | Página de inicio: filtros, número, tabla, paginación y al azar |
| `src/app/restaurante-detalle/` | Página de un restaurante (`detalle/:id`) |
| `src/app/no-encontrada/` | Página 404 (ruta `**`) |
| `src/app/app.html` | Cabecera con el logo (vuelve al inicio) y `<router-outlet />` |
| `src/styles.css` | Bootstrap y colores del diseño Txotx (estilos de toda la aplicación) |
| `*.css` de cada componente | Estilos solo de esa página |

## Aportaciones personales

- Restaurante al azar (paso 12): del territorio elegido o de toda Euskadi.
- Orden por nombre o por municipio.
- Los filtros se conservan al volver del detalle (localStorage, Tema 04). «Limpiar filtros» los vacía.
- Diseño propio Txotx y adaptable al móvil (columnas de Bootstrap).
- Página 404 (ruta `**`) y un título en cada ruta (Tema 02).
