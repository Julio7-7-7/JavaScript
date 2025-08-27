class Persona {
  //CREANDO UN ATRIBUTO ESTATICO
  static contador = 1;

  constructor(nombre, apellido, edad) {
    this._nombre = nombre;
    this._apellido = apellido;
    this._edad = edad;
    //USAMOS EL ATRIBUTO ESTÁTICO EN EL CONSTRUCTOR PARA QUE SE VAYA INCREMENTANDO CADA QUE SE CREE UNA INSTANCIA DE LA CLASE PERSONA
    //CREAMOS UN NUEVO VALOR DE ID PARA QUE SE GUARDE ESTE ITERADOR Y PODAMOS MOSTRARLO COMO ID PERSONAL DE CADA OBJETO
    this.idPersonal = Persona.contador++;
  }

  get nombre() {
    return this._nombre;
  }

  get apellido() {
    return this._apellido;
  }

  get edad() {
    return this._edad;
  }

  set nombre(nombre) {
    this._nombre = nombre;
  }

  set apellido(apellido) {
    this._apellido = apellido;
  }

  set edad(edad) {
    this._edad = edad;
  }

  nombreCompleto() {
    return `La persona de id: ${this.idPersonal} de nombre completo ${this._nombre} ${this._apellido}`;
  }

  //LA CLASE OBJETC ES EL PADRE DE TODAS Y HEREDA SUS METODOS LOS CUALES PODEMOS SOBREESCRIBIR
  toString() {
    return this.nombreCompleto();
  }

  //CREANDO UNA FUNCIÓN ESTÁTICA QUE SÓLO PUEDE ACCEDERSE CON LA CLASE Y NO CON LOS OBJETOS
  static saludar(persona) {
    return `Hola ${persona}`;
  }
}

//CREACION DE UN OBJETO DE LA CLASE PRSONA
let persona1 = new Persona("Julio", "Toledo", 21);

//IMPRIMIMOS ESE OBNJETO
//console.log(persona1);

//CON EL METODO GET PODEMOS OBTENER UNA POR UNA SUS PROPIEDADES
console.log(persona1.nombre);

//LLAMANDO AL TOSTRING MODIFICADO
console.log(persona1.toString());

//CON EL METODO SET PODEMOS MODIFICAR ESAS PROPIEDADES
persona1.nombre = "Julio César";

console.log(persona1.nombre);

//HERENCIA EN JS
class Empleado extends Persona {
  //CUANDO CREAMOS EL CONSTRUCTOR NO DEBEMOS OLVIDARNOS DE LLAMAR A LOS ATRIBUTOS DE LA CLASE PADRE CON SUPER()
  constructor(nombre, apellido, edad, departamento) {
    super(nombre, apellido, edad);
    this._departamento = departamento;
  }

  set departamento(departamento) {
    this._departamento = departamento;
  }

  get departamento() {
    return this._departamento;
  }

  //SOBREESCRIBIMOS EL METODO NOMBRE COMPLETO PARA QUE LA CLASE HIJA PUEDA AUMENTARLE ATRIBUTOS
  nombreCompleto() {
    return (
      super.nombreCompleto() +
      ` y trabaja en el departamento de ${this.departamento}`
    );
  }
}

//CREACION DEL OBJETO TRABAJADOR1
let trabajador1 = new Empleado("Cesar", "Vaca", 21, "Sistemas");
//console.log(trabajador1);

//IMPRIMIENDO DESDE EL NOMBRECOMPLETO MODIFICADO DE LA CLASE HIJA
console.log(trabajador1.nombreCompleto());

//IMPRIMIENDO CON EL TOSTRING MODIFICADO DESDE LA CLASE PADRE
console.log(trabajador1.toString());

//TRATANDO DE IMPRIMIR UNA FUNCIÓN ESTÁTICA DESDE UN OBJETO
//trabajador1.saludar();

console.log(Persona.saludar(persona1._nombre));

//LLAMANDO AL ATRIBUTO ESTATICO
console.log(Persona.contador);
