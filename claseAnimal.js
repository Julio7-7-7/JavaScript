class Animal {
  constructor(especie, raza, sexo) {
    this._especie = especie;
    this._raza = raza;
    this._sexo = sexo;
  }

  set especie(especie) {
    this._especie = especie;
  }

  get especie() {
    return this._especie;
  }

  set raza(raza) {
    this._raza = raza;
  }

  get raza() {
    return this._raza;
  }

  set sexo(sexo) {
    this._sexo = sexo;
  }

  get sexo() {
    return this._sexo;
  }

  hacerRuido() {
    return `Este ${this.especie} de raza ${this.raza} puede hacer ruido`;
  }
}

let animal1 = new Animal("Gato", "siames", "Macho");

console.log(animal1.hacerRuido());

class Perro extends Animal {
  constructor(especie, raza, sexo, edad) {
    super(especie, raza, sexo);
    this._edad = edad;
  }

  set edad(edad) {
    this._edad = edad;
  }

  get edad() {
    return this._edad;
  }

  //SE PUEDE HEREDAR LOS METODOS DE LAS CLASES PADRES Y AUMENTARLE COSAS CON EL METODO SUPER() SE LE LLAMA SOBREESCRITURA
  hacerRuido() {
    return (
      super.hacerRuido() + `, en este caso ladrar y tiene ${this.edad} años`
    );
  }
}

let perro1 = new Perro("Perro", "Pastor aleman", "macho", 3);

console.log(perro1);
console.log(perro1.hacerRuido());
