//FUNCIONES FLECHA

let saludo = (nombre) => {
  console.log(`Hola ${nombre}`);
};

saludo("Julio");

//FUNCIONES DE TIPO CALLBACK
function saludar1(años) {
  console.log(`Hola persona de ${años} años. Desde la función saludar 1 waos`);
}

function saludar2(años) {
  console.log(`Hola persona de ${años} años. Desde la función saludar 2 waos`);
}

function saludar3(años) {
  console.log(`Hola persona de ${años} años. Desde la función saludar 3 waos`);
}

function edad(nacimiento, actual, cllBckSaludar1) {
  let años = actual - nacimiento;
  cllBckSaludar1(años);
}

edad(2003, 2025, saludar1);
edad(2008, 2025, saludar2);
edad(1995, 2025, saludar3);

//VERIFICADOR DE EDADES

function verificarEdad(edad) {
  let resultado =
    edad >= 18
      ? console.log(`Hola. Por lo que veo tienes ${edad} así que puedes pasar`)
      : console.log(
          `Hola. Por lo que veo tienes ${edad} así que no puedes pasar por ser menor de edad`
        );
}

function guardia(actual, nacimiento, cllbkVerificarEdad) {
  let edad = actual - nacimiento;
  cllbkVerificarEdad(edad);
}

guardia(2025, 2003, verificarEdad);
guardia(2025, 2010, verificarEdad);

setTimeout(() => console.log("--<--"), 2000);
setTimeout(() => console.log("---<---"), 5000);
setTimeout(() => console.log("----<----"), 7000);
setTimeout(() => console.log("-----<-----"), 9000);

setTimeout(() => {
  guardia(2025, 2003, verificarEdad);
}, 11000);

//FUNCION SETINTERVAL

// let reloj = () => {
//   let tiempo = new Date;
//   console.log(`${tiempo.getHours()}:${tiempo.getMinutes()}:${tiempo.getSeconds()}`)
// }

// setInterval(reloj, 1000)
