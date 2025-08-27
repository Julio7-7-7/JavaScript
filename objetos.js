//manera simplificada de crear y leer objetos
let persona = {
  nombre: "Julio",
  apellido: "Toledo",
  edad: 21,
  correo: "julio.toledo@gmail.com",
  idioma: "es",

  //CREAR UNA FUNCIÓN DENTRO DE UN OBJETO
  // nombreCompleto: function () {
  //   return this.nombre + " " + this.apellido;
  // }

  get lang() {
    return this.idioma.toUpperCase();
  },

  // CREAR UNA FUNCIÓN SET
  set lang(lang) {
    this.idioma = lang.toUpperCase();
  },

  //CREAR UNA FUNCIÓN USANDO EL MÉTODO GET
  get nombreCompleto() {
    return this.nombre + " " + this.apellido;
  },
};

console.log(`El nombre completo de la persona es ${persona.nombreCompleto}`);
console.log(`Esta persona habla ${persona.lang}`);
persona.lang = "en";
console.log(persona.lang);

// console.log(`El nombre de la persona es ${persona.nombre}`);

// //otra manera de crear y leer objetos

// let persona2 = new Object();

// persona2.nombre = ["Julio"];

// console.log(persona2.nombre);

// // recorrer objetos con un for in

// for (atributos in persona) {
//   console.log(persona);
//   console.log(persona[atributos]);
// }

//Imprimir un objeto en forma de array

// let personaArray = Object.values(persona);
// console.log(personaArray);

// //imprimir un objeto en forma de string

// let personaString = JSON.stringify(persona);
// console.log(personaString);
