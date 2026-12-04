// Función genérica: recibe un valor de cualquier tipo (T)
// y devuelve ese mismo valor, con el mismo tipo (T)
function devolverValor<T>(valor: T): T {
  return valor;
}

// 1. La función recibe distintos tipos y devuelve el mismo tipo
const texto = devolverValor("Hola");      // T = "Hola"  (un string)
const numero = devolverValor(100);        // T = 100     (un number)
const booleano = devolverValor(true);     // T = true    (un boolean)
const lista = devolverValor([1, 2, 3]);   // T = number[] (un array)

console.log(texto, numero, booleano, lista);

// 2. TypeScript recuerda el tipo: por eso podemos usar sus métodos
console.log(texto.toUpperCase()); // método de string
console.log(numero.toFixed(2));   // método de number
console.log(lista.length);        // propiedad de array

// 3. Ejemplo indicando el tipo genérico de forma explícita: <string>
const nombre = devolverValor<string>("Fernando");
console.log(nombre);