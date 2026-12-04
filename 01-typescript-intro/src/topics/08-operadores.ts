// 1. Interfaz Pasajero (hijos es opcional: ?)
interface Pasajero {
  nombre: string;
  hijos?: string[];
}

// 2. Dos pasajeros
const pasajero1: Pasajero = {
  nombre: "Jorge", // sin hijos
};

const pasajero2: Pasajero = {
  nombre: "Felipe",
  hijos: ["Natalia", "Gabriel"],
};

// 3. imprimirHijos: usa ?. para leer hijos de forma segura
function imprimirHijos(pasajero: Pasajero): void {
  const cuantosHijos = pasajero.hijos?.length;
  console.log(pasajero.nombre + ":", cuantosHijos);
}

// 4. Comprobamos con los dos pasajeros
imprimirHijos(pasajero1);
imprimirHijos(pasajero2);

// 5. imprimirHijos2: igual, pero con || muestra 0 si no tiene hijos
function imprimirHijos2(pasajero: Pasajero): void {
  const cuantosHijos = pasajero.hijos?.length || 0;
  console.log(pasajero.nombre + ":", cuantosHijos);
}

imprimirHijos2(pasajero1);
imprimirHijos2(pasajero2);