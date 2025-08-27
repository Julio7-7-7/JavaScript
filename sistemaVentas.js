class Producto {
  static contadorProducto = 0;

  constructor(nombre, precio) {
    this._idProducto = ++Producto.contadorProducto;
    this._nombre = nombre;
    this._precio = precio;
  }

  get idProducto() {
    return this._idProducto;
  }

  set nombre(nombre) {
    this._nombre = nombre;
  }

  get nombre() {
    return this._nombre;
  }

  set precio(precio) {
    this._precio = precio;
  }

  get precio() {
    return this._precio;
  }

  toString() {
    return `ID : ${this._idProducto} Nombre: ${this.nombre}, Precio: ${this._precio}`;
  }
}

class Orden {
  static contadorOrdenes = 0;

  //CREANDO UNA CONSTANTE ESTÁTICA(ES RECOMENDABLE PONERLA EN MAYÚSCULA)
  static get MAX_PRODUCTOS() {
    return 5;
  }

  constructor() {
    this._idOrden = ++Orden.contadorOrdenes;
    this._productos = [];
    //this._contadorProductosAgregados = 0;
  }

  get idOrden() {
    return this._idOrden;
  }

  agregarProducto(producto) {
    if (this._productos.length < Orden.MAX_PRODUCTOS) {
      this._productos.push(producto);
    } else {
      console.log("No se pueden agregar más productos");
    }
  }

  calcularTotal() {
    let totalVenta = 0;
    //SI QUIERES TRABAJAR CON EL CONTENIDO DE UN ITERABLE USA FOR OF
    for (let producto of this._productos) {
      totalVenta += producto.precio;
    }
    return totalVenta;
  }

  mostrarOrden() {
    let productosOrden = "";
    for (let producto of this._productos) {
      productosOrden += ` { ${producto.toString()} }`;
    }
    console.log(
      `Orden : ${
        this._idOrden
      } Total: ${this.calcularTotal()}, productos : ${productosOrden}`
    );
  }
}

let leche = new Producto("leche", 7);
console.log(leche.toString());

let harina = new Producto("harina", 5);
console.log(harina.toString());

let huevo = new Producto("huevo", 10);
console.log(huevo.toString());

let queso = new Producto("queso", 30);
console.log(queso.toString());

let azucar = new Producto("azucar", 5);
console.log(azucar.toString());

let fOrden = new Orden();
fOrden.agregarProducto(leche);
fOrden.agregarProducto(harina);
fOrden.agregarProducto(huevo);
fOrden.agregarProducto(queso);
fOrden.agregarProducto(azucar);
fOrden.agregarProducto(azucar);

fOrden.mostrarOrden();
