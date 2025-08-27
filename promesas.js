let miPromesa = new Promise((resolver, rechazar) => {
  let expresion = false;
  if (expresion) {
    resolver("Resolvió correcto");
  } else rechazar("Se produjo un error");
});

// miPromesa.then(
//   valor => console.log(valor),
//   error => console.log(error)
// );

miPromesa
  .then((valor) => console.log(valor))
  .catch((error) => console.log(error));

let miPromesaEdad = new Promise((resolve, reject) => {
  let edad = 19;
  if (edad > 18) {
    resolve("Es mayor de edad. Si pasa");
  } else {
    reject("Es menor no pasa waos");
  }
});

miPromesaEdad
  .then((valor) => console.log(valor))
  .catch((error) => console.log(error));

let miPromesaTimeout = new Promise((resolve, reject) => {
  let resultado = true;
  if (resultado) {
    setTimeout(() => resolve("Hola despues de dos segundos"), 2000);
  } else {
    reject("Nou");
  }
});

miPromesaTimeout.then((valor) => console.log(valor));

let promesa = new Promise((resolver) => {
    //console.log('inicio promesa');
    setTimeout( ()=> resolver('saludos con promesa y timeout'), 3000);
    //console.log('fin promesa');
});

//promesa.then(valor => console.log(valor));

//async indica que una función regresa una promesa
async function miFuncionConPromesa(){
    return 'saludos con promesa y async';
}

//miFuncionConPromesa().then(valor => console.log(valor));

//async/await
async function funcionConPromesaYAwait(){
    let miPromesa = new Promise( resolver => {
        resolver('Promesa con await');
    });

    console.log( await miPromesa );
}

//funcionConPromesaYAwait();

//promesas, await, async y setTimeout
async function funcionConPromesaAwaitTimeout(){
    console.log('inicio función');
    let miPromesa = new Promise(resolver => {
        setTimeout(()=> resolver('promesa con await y timeout'), 3000);
    });
    console.log( await miPromesa);
    console.log('fin función');
}

funcionConPromesaAwaitTimeout();
