

// La función no tiene nombre, así que la guardamos en la constante resultado2
const resultado2 = (a: number, b: number): number => {
  return a + b;
};

// Llamamos a la función y guardamos el resultado en resultado3
const resultado3 = resultado2(20, 30);
console.log(resultado3); // 50



// ----- Parte 4: función multiplicar -----

// numero: obligatorio | otroNumero: opcional (?) | base: por defecto vale 3
function multiplicar(numero: number, otroNumero?: number, base: number = 3): number {
  return numero * base;
}

// 1. Pasando numero y otroNumero, sin base -> base vale 3
const resultado4 = multiplicar(5, 10);
console.log(resultado4); // 15

// 2. Pasando solo numero -> base vale 3
const resultado5 = multiplicar(5);
console.log(resultado5); // 15

// 3. Pasando los tres parámetros -> base vale 2
const resultado6 = multiplicar(5, 10, 2);
console.log(resultado6); // 10

// 4. Pasando undefined en base -> se usa el valor por defecto (3)
const resultado7 = multiplicar(5, 10, undefined);
console.log(resultado7); // 15