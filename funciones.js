// function sumaSimple(a, b) {
//   console.log(`La suma de ${a} + ${b} = ${a + b}`);
// }

// sumaSimple(5, 7);

function cambiarArray(parametro) {
  parametro[0] = 0;
}

let arraY = [1, 1, 2, 3, 4, 5];
console.log(`Este es el array original : ${arraY}`);

cambiarArray(arraY);

console.log(`Ahora este es el array modificado waos ${arraY}`);
