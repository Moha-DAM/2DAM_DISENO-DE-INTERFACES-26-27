// ----- Parte 5: función curar -----

// 1. Interfaz PersonajeLOR
interface PersonajeLOR {
  nombre: string;
  pv: number; // puntos de vida
}

// 2, 3 y 4. Función curar: suma puntos de vida y no devuelve nada (void)
function curar(personaje: PersonajeLOR, cantidad: number): void {
  personaje.pv = personaje.pv + cantidad;
  console.log(personaje);
}

// 5. Creamos el personaje
const nuevoPersonaje: PersonajeLOR = {
  nombre: "Strider",
  pv: 50,
};

// 6. Llamamos a curar con 20 puntos de curación
curar(nuevoPersonaje, 20);