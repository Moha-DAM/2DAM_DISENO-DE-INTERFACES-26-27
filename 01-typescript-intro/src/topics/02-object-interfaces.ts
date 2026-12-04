// 1. Array de habilidades
const habilidades: string[] = ["Bash", "Counter", "Healing"];

// 2. Interfaz Personaje
interface Personaje {
  nombre: string;
  hp: number;
  habilidades: string[];
  puebloNatal?: string; // el ? significa que es opcional
}

// 3. Objeto personaje (sin puebloNatal)
const personaje: Personaje = {
  nombre: "Strider",
  hp: 100,
  habilidades: habilidades,
};

// 4. Añadimos después puebloNatal
personaje.puebloNatal = "Pueblo Paleta";

// 5. Mostramos el personaje
console.table(personaje);
console.log(personaje);