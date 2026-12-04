// 1. Interfaz Producto
interface Producto {
  descripcion: string;
  precio: number;
}

// 2. Dos objetos que cumplen la interfaz Producto
const telefono: Producto = {
  descripcion: "Nokia A1",
  precio: 600,
};

const tableta: Producto = {
  descripcion: "iPad Air",
  precio: 400,
};

// 3. Función calculaISV: suma los precios y devuelve el 15% del total
function calculaISV(productos: Producto[]): number {
  let total = 0;

  for (const producto of productos) {
    total = total + producto.precio;
  }

  return total * 0.15;
}

// 4. Array articulos con los dos productos
const articulos: Producto[] = [telefono, tableta];

// 5. Llamamos a la función con el array
const isv = calculaISV(articulos);

// 6. Mostramos el ISV
console.log("ISV:", isv);