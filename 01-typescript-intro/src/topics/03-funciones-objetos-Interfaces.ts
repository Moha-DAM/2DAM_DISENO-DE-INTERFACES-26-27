interface SuperHeroe {
    nombre: string;
    edad: number;
    direccion: {
        calle: string;
        pais: string;
        ciudad: string;
    };
    mostrarDireccion(): string; // función sin parámetros que devuelve un string
}

const superHeroe: SuperHeroe = {
    nombre: "Spiderman",
    edad: 30,
    direccion: {
        calle: "Main St",
        pais: "USA",
        ciudad: "NY",
    },

    // Método: con this accedemos a las propiedades del propio objeto
    mostrarDireccion() {
        return this.nombre + " vive en " + this.direccion.ciudad + ", " + this.direccion.pais;
    },
};

// Llamamos al método, guardamos el resultado y lo mostramos
const direccion = superHeroe.mostrarDireccion();
console.log(direccion);