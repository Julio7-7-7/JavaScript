class Persona {
  static contadorPersona = 0;

  constructor(nombre, apellido, edad) {
    this._nombre = nombre;
    this._apellido = apellido;
    this._edad = edad;
    this._idPersona = ++Persona.contadorPersona;
  }

  set nombre(nombre) {
    this._nombre = nombre;
  }

  get nombre() {
    return this._nombre;
  }

  set apellido(apellido) {
    this._apellido = apellido;
  }

  get apellido() {
    return this._apellido;
  }

  set edad(edad) {
    this._edad = edad;
  }

  get edad() {
    return this._edad;
  }

  get idPersona() {
    return this._idPersona;
  }

  toString() {
    return `Esta persona es ${this.nombre} ${this.apellido} con ID: "${this.idPersona}" con ${this._edad} años`;
  }
}

//CREANDO LA CLASE EMPLEADO (HIJA DE LA CLASE PERSONA)
class Empleado extends Persona {
  static contadorEmpleado = 0;

  constructor(nombre, apellido, edad, sueldo) {
    super(nombre, apellido, edad);
    this._idEmpleado = ++Empleado.contadorEmpleado;
    this._sueldo = sueldo;
  }

  get idEmpleado() {
    return this._idEmpleado;
  }

  set sueldo(sueldo) {
    this._sueldo = sueldo;
  }

  get sueldo() {
    return this._sueldo;
  }

  toString() {
    return super.toString() + ` y cuenta con IDEmpleado : ${this._idEmpleado}`;
  }
}

//CREANDO LA CLASE CLIENTE (HIJA DE CLASE PERSONA)
class Cliente extends Persona {
  static nroCliente = 0;

  constructor(nombre, apellido, edad) {
    super(nombre, apellido, edad);
    this._idCliente = ++Cliente.nroCliente;
    this._fechaRegisto = new Date();
  }

  get idCliente() {
    return this._idCliente;
  }

  set fechaRegisto(fecha) {
    this._fechaRegisto = fecha;
  }

  get fechaRegisto() {
    return this.fechaRegisto;
  }

  toString() {
    return (
      super.toString() +
      ` Y es el cliente nro : ${this._idCliente} registrado el día ${this._fechaRegisto}`
    );
  }
}

let persona1 = new Persona("julio", "toledo", 21);
console.log(persona1.toString());

let persona2 = new Persona("julio", "vaca", 21);
console.log(persona2.toString());

let empleado1 = new Empleado("Juan", "Perez", 18, 2800);
console.log(empleado1.toString());

let cliente1 = new Cliente("Tyler", "Joshep", "30");
console.log(cliente1.toString());
