let a, b, c;

a = 10;
console.log(a);

++a;
console.log(a);

a += 4;
console.log(a);

c = "15";

//usando string interpolation
console.log(`${a} === ${c} is -> ${a === c}`);

//rangos
let minimo = 0,
  maximo = 5,
  dato = 3;

let dentroRango = dato >= 0 && dato <= 5;
console.log(dentroRango);

let d, e, f;
d = 50;
e = -10;
f = 20;

let resultD = d > 0 ? "Es positivo" : "Es negativo";
let resultE = e > 0 ? "Es positivo" : "Es negativo";

console.log(`El numero ${d} es ${resultD}`);
console.log(`El numero ${e} es ${resultE}`);

f > 0
  ? console.log(`Mi numero ${f} es positivo`)
  : console.log(`Mi numero ${f} es negativo`);
