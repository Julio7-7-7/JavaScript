// while (contador < repeticiones) {
//   console.log(contador++);
// }

// do {
//   console.log(contador2++);
// } while (contador2 < repeticiones);

let repeticiones = 10;

// for(let contador = 1; contador<=repeticiones; contador += 3){
//   console.log(contador)
// }

// console.log("Serie fibonacci primeros 10 numeros")

// let maximo = 10, acumulador=0;

// for(let i = 1; i <= maximo ; i++){
//   acumulador += i;
//   console.log(acumulador)
// }

// console.log("Esta es la serie fibonacci en ciclo while");

// let i = 1,
//   acumulador = 0;

// while (i <= repeticiones) {
//   acumulador += i;
//   console.log(acumulador);
//   i++;
// }

// let numerosArreglos=[1,3,5,7,8,9,10];
// let i=0;
// while(i<numerosArreglos.length){
//   console.log(numerosArreglos[i]);
//   i++;
// }

let matrizPrueba = [
  [1, 3, 5, 7, 9],
  [2, 4, 6, 8, 10],
];

for (let i = 0; i < matrizPrueba.length; i++) {
  for (let j = 0; j < matrizPrueba[i].length; j++) {
    console.log(matrizPrueba[i][j]);
  }
}
