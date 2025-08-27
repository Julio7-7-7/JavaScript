function funcionRecursiva(n) {
  if (n == 1) {
    console.log(n);
  } else {
    console.log(n);
    funcionRecursiva(n - 1);
  }
}

funcionRecursiva(5);

function funcionRecursiva2(n) {
  if (n > 1) {
    funcionRecursiva2(n - 1);
  }
  console.log(n);
}

funcionRecursiva2(5);
