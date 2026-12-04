// 1. Array de tipo string[] con tres personajes
const personajes: string[] = ["Goku", "Vegeta", "Trunks"];

// 2. Desestructuración: cada posición del array va a una variable
const [p1, p2, p3] = personajes;

// 3. Mostramos cada variable con un mensaje
console.log("Personaje 1:", p1);
console.log("Personaje 2:", p2);
console.log("Personaje 3:", p3);

// Truco: si solo quieres el tercero, deja huecos con comas:
const [ , , tercero] =personajes 
console.log(tercero); // Trunks