// 1. Array vacío
const habilidades1: string[] = [];

// 2. Array con number, string, boolean, array y objeto
const habilidades2 = [100, "Bash", true, ["Counter", "Healing"], { nombre: "Mohammed" }];

// 3. Array con varios textos y un número
const habilidades3 = ["Bash", "Counter", "Healing", 100];

// 4. Array que solo permite boolean, string o number
const habilidades4: (boolean | string | number)[] = [true, "Bash", 100];

habilidades4.push( "mohammed");

console.log(habilidades1);
console.log(habilidades2);
console.log(habilidades3);
console.log(habilidades4);