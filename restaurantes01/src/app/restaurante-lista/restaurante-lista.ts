import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { Restaurante } from '../interfaces/restaurante';
import { Restaurantes } from '../services/restaurantes';
import { clave, distintos, mismoTexto } from '../textos';

@Component({
  imports: [FormsModule, RouterLink, NgxPaginationModule],
  selector: 'app-restaurante-lista',
  styleUrl: './restaurante-lista.css',
  templateUrl: './restaurante-lista.html',
})
export class RestauranteLista implements OnInit {
  private servicio = inject(Restaurantes);
  private router = inject(Router);

  // Datos y estados (Tema 01: cargando, error y datos).
  // Zoneless: los datos van en signals; si no, la pantalla no se actualiza.
  restaurantes = signal<Restaurante[]>([]);
  cargando = signal(true);
  error = signal('');

  // Aportación: conservar los filtros al volver del detalle (localStorage, Tema 04).
  // Al crear el componente leemos lo guardado; si no hay nada, un objeto vacío.
  private readonly CLAVE = 'txotx-filtros';
  private guardados = JSON.parse(localStorage.getItem(this.CLAVE) ?? '{}');

  // Filtros y página (empiezan con lo guardado, o vacíos)
  busqueda = signal<string>(this.guardados.busqueda ?? '');
  territorio = signal<string>(this.guardados.territorio ?? '');
  municipio = signal<string>(this.guardados.municipio ?? '');
  orden = signal<string>(this.guardados.orden ?? 'nombre');
  pagina = signal<number>(this.guardados.pagina ?? 1);
  readonly porPagina = 10;

  // Primer select: territorios sin repetir (por contenido) y ordenados
  territorios = computed(() =>
    distintos(this.restaurantes().map((r) => r.territory), true)
  );

  // Restaurantes del territorio elegido (o todos si no hay territorio)
  delTerritorio = computed(() => {
    const t = this.territorio();
    if (t === '') {
      return this.restaurantes();
    }
    return this.restaurantes().filter((r) => mismoTexto(r.territory, t));
  });

  // Segundo select: solo los municipios del territorio elegido
  municipios = computed(() =>
    distintos(this.delTerritorio().map((r) => r.municipality))
  );

  // Lo que se ve en la tabla: territorio + municipio + texto buscado
  filtrados = computed(() => {
    const texto = clave(this.busqueda());
    const muni = clave(this.municipio());

    const lista = this.delTerritorio().filter(
      (r) =>
        clave(r.municipality).includes(texto) &&
        (muni === '' || clave(r.municipality) === muni)
    );

    // sort() cambia el array original: ordenamos una copia
    return [...lista].sort((a, b) =>
      this.orden() === 'municipio'
        ? a.municipality.localeCompare(b.municipality)
        : a.documentName.localeCompare(b.documentName)
    );
  });

  // Texto debajo del número: «en toda Euskadi», «en Getxo · Bizkaia»…
  donde = computed(() => {
    const partes = [this.municipio(), this.territorio()].filter((p) => p !== '');
    let texto = partes.length > 0 ? 'en ' + partes.join(' · ') : 'en toda Euskadi';
    if (this.busqueda().trim() !== '') {
      texto += ` · municipio con «${this.busqueda().trim()}»`;
    }
    return texto;
  });

  // «Mostrando 1–10 de 712»
  desde = computed(() =>
    this.filtrados().length === 0 ? 0 : (this.pagina() - 1) * this.porPagina + 1
  );
  hasta = computed(() =>
    Math.min(this.pagina() * this.porPagina, this.filtrados().length)
  );

  ngOnInit(): void {
    this.servicio.todos().subscribe({
      next: (lista) => {
        // Paso 4: cuántos han llegado y la propia lista
        console.log('Restaurantes cargados:', lista.length);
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

  // Guarda los filtros y la página en localStorage (texto con JSON.stringify)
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

  // Al cambiar un filtro, volvemos a la página 1 y guardamos
  cambiarBusqueda(texto: string): void {
    this.busqueda.set(texto);
    this.pagina.set(1);
    this.guardar();
  }

  cambiarTerritorio(t: string): void {
    this.territorio.set(t);
    this.municipio.set(''); // un municipio de otro territorio no vale
    this.pagina.set(1);
    this.guardar();
  }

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

  cambiarPagina(p: number): void {
    this.pagina.set(p);
    this.guardar();
  }

  limpiar(): void {
    this.busqueda.set('');
    this.territorio.set('');
    this.municipio.set('');
    this.pagina.set(1);
    this.guardar();
  }

  // Paso 12: un restaurante al azar del territorio elegido (o de toda Euskadi)
  alAzar(): void {
    const lista = this.delTerritorio();
    if (lista.length === 0) {
      return;
    }
    const i = Math.floor(Math.random() * lista.length); // de 0 a length - 1
    this.router.navigate(['/detalle', lista[i].id]);
  }
}
