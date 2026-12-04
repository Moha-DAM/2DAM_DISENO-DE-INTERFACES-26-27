// ----- Parte 1: clase Heroe1 con public, private y static -----

class Heroe1 {
  public nombre: string = "Ironman";     // public: se usa desde fuera
  private edad: number = 45;             // private: solo dentro de la clase
  static equipo: string = "Vengadores";  // static: pertenece a la clase, no a cada objeto

  // Método público para ver la propiedad privada desde fuera
  public mostrarEdad(): number {
    return this.edad;
  }
}

const heroe1 = new Heroe1();

console.log(heroe1.nombre);        // public
console.log(heroe1.mostrarEdad()); // private, a través de un método
console.log(Heroe1.equipo);        // static, con el nombre de la clase
// console.log(heroe1.edad);       // ERROR: edad es private


// ----- Parte 2: clase Heroe con constructor -----

class Heroe {
  public alterEgo: string;
  public edad: number;
  public nombreReal: string;

  constructor(alterEgo: string, edad: number, nombreReal: string) {
    this.alterEgo = alterEgo;
    this.edad = edad;
    this.nombreReal = nombreReal;
  }
}

const ironman = new Heroe("Ironman", 45, "Tony Stark");
console.log(ironman);