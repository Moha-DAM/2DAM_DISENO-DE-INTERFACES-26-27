import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { Restaurante } from '../interfaces/restaurante';
import { Restaurantes } from '../services/restaurantes';
import { clave, distintos } from '../textos';

// Página de inicio: filtros, número, tabla, paginación y restaurante al azar
@Component({
  imports: [FormsModule, RouterLink, NgxPaginationModule],
  selector: 'app-restaurante-lista',
  styleUrl: './restaurante-lista.css',
  templateUrl: './restaurante-lista.html',
})
export class RestauranteLista implements OnInit {
  private servicio = inject(Restaurantes);
  private router = inject(Router);

  // Datos y estados (Tema 01). Zoneless: todo en signals
  restaurantes = signal<Restaurante[]>([]);
  cargando = signal(true);
  error = signal('');

  // Aportación: los filtros se guardan en localStorage (Tema 04).
  // Si no hay nada guardado, getItem() da null y usamos '{}'
  private readonly CLAVE = 'txotx-filtros';
  private guardados = JSON.parse(localStorage.getItem(this.CLAVE) ?? '{}');

  // Filtros y página: empiezan con lo guardado (o vacíos)
  busqueda = signal<string>(this.guardados.busqueda ?? '');
  territorio = signal<string>(this.guardados.territorio ?? '');
  municipio = signal<string>(this.guardados.municipio ?? '');
  orden = signal<string>(this.guardados.orden ?? 'nombre');
  pagina = signal<number>(this.guardados.pagina ?? 1);
  readonly porPagina = 10;

  // Paso 9: primer select, territorios sin repetir.
  // Por contenido: si un texto contiene a otro («Gipuzkoa Gipuzkoa»), sobra
  territorios = computed(() => {
    const lista = distintos(this.restaurantes().map((r) => r.territory));
    return lista.filter(
      (t) => !lista.some((otro) => otro !== t && clave(t).includes(clave(otro)))
    );
  });

  // Restaurantes del territorio elegido (vacío = todos)
  delTerritorio = computed(() => {
    const t = clave(this.territorio());
    return t === ''
      ? this.restaurantes()
      : this.restaurantes().filter((r) => clave(r.territory).includes(t));
  });

  // Pasos 8 y 9: segundo select, solo los municipios del territorio elegido
  municipios = computed(() =>
    distintos(this.delTerritorio().map((r) => r.municipality))
  );

  // Pasos 5 y 9: lo que se ve en la tabla (texto + territorio + municipio)
  filtrados = computed(() => {
    const texto = clave(this.busqueda());
    const muni = clave(this.municipio());

    const lista = this.delTerritorio().filter(
      (r) =>
        clave(r.municipality).includes(texto) &&
        (muni === '' || clave(r.municipality) === muni)
    );

    // Aportación: orden por nombre o por municipio (sort sobre una copia)
    return [...lista].sort((a, b) =>
      this.orden() === 'municipio'
        ? a.municipality.localeCompare(b.municipality)
        : a.documentName.localeCompare(b.documentName)
    );
  });

  // Paso 4: al cargar, pedimos todos y los escribimos en la consola
  ngOnInit(): void {
    this.servicio.todos().subscribe({
      next: (lista) => {
        console.log(`${lista.length} restaurantes cargados`);
        console.log(lista);
        this.restaurantes.set(lista);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('No hemos podido cargar los restaurantes.');
        this.cargando.set(false);
      },
    });
  }

  // Guarda los filtros como texto JSON
  private guardar(): void {
    const filtros = {
      busqueda: this.busqueda(),
      territorio: this.territorio(),
      municipio: this.municipio(),
      orden: this.orden(),
      pagina: this.pagina(),
    };
    localStorage.setItem(this.CLAVE, JSON.stringify(filtros));
  }

  // Paso 7: al cambiar un filtro, volvemos a la página 1
  cambiarBusqueda(texto: string): void {
    this.busqueda.set(texto);
    this.pagina.set(1);
    this.guardar();
  }

  // Paso 9: al cambiar el territorio, vaciamos el municipio
  cambiarTerritorio(t: string): void {
    this.territorio.set(t);
    this.municipio.set('');
    this.pagina.set(1);
    this.guardar();
  }

  // Los demás cambios: guardar el valor y volver a la página 1
  cambiarMunicipio(m: string): void {
    this.municipio.set(m);
    this.pagina.set(1);
    this.guardar();
  }

  cambiarOrden(o: string): void {
    this.orden.set(o);
    this.pagina.set(1);
    this.guardar();
  }

  // La llama <pagination-controls> con el número de página
  cambiarPagina(p: number): void {
    this.pagina.set(p);
    this.guardar();
  }

  // Aportación: vacía todos los filtros
  limpiar(): void {
    this.busqueda.set('');
    this.territorio.set('');
    this.municipio.set('');
    this.pagina.set(1);
    this.guardar();
  }

  // Paso 12: uno al azar del territorio elegido (o de toda Euskadi)
  alAzar(): void {
    const lista = this.delTerritorio();
    if (lista.length === 0) {
      return;
    }
    const i = Math.floor(Math.random() * lista.length); // de 0 a length - 1
    this.router.navigate(['/detalle', lista[i].id]);
  }
}
