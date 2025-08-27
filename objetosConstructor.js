// function Persona(nombre, apellido, edad) {
//   this.nombre = nombre;
//   this.apellido = apellido;
//   this.edad = edad;
//   this.nombreCompleto = function () {
//     return `Esta persona se llama ${this.nombre} ${this.apellido} y tiene ${this.edad} años`;
//   };
// }

// //AGREGAR UN ATRIBUTO AL OBJETO SIN IRSE HASTA EL CONSTRUCTOS
// Persona.prototype.telefono = "68942185"

// let estudiante = new Persona("Julio", "Toledo", 21);
// console.log(estudiante);
// console.log(estudiante.nombreCompleto());
// console.log(estudiante.telefono)

//SE PUEDE LLAMAR A LOS METODOS DE UN OBJETO DESDE OTROS

let persona2 = {
  nombre: "césar",
  apellido: "vaca",
  //LAS FUNCIONES PUEDEN TENER ARGUMENTOS QUE LUEGO SE PUEDEN LLAMAR A TRAVÉS DEL MÉTODO CALL
  nombreComplete: function (titulo, telefono) {
    return `La persona es : ${titulo} ${this.nombre} ${this.apellido} de numero de telefono ${telefono}`;
  },
};

let persona3 = {
  nombre: "juan",
  apellido: "Perez",
};

console.log(persona2.nombreComplete("Ingeniero", 68948185));
console.log(persona2.nombreComplete.call(persona3, "ingeniero", 75063827));
