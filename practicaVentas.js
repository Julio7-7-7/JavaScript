class Producto {
  static contadorProductos = 0;

  constructor(nombre, precio) {
    this._idProducto = ++Producto.contadorProductos;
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
    return `|ID: ${this.idProducto}| Nombre: ${this._nombre}| Precio: ${this._precio}$|`;
  }
}

class Orden {
  static contadorOrden = 0;

  static get MAX_PRODUCTOS() {
    return 5;
  }

  constructor() {
    this._idOrden = ++Orden.contadorOrden;
    this._productos = [];
  }

  get idOrden() {
    return this._idOrden;
  }

  agregarProducto(producto) {
    if (this._productos.length < Orden.MAX_PRODUCTOS) {
      this._productos.push(producto);
    } else console.log("Ha alcanzado el máximo de productos");
  }

  calcularTotal() {
    let total = 0;
    for (let producto of this._productos) {
      total += producto.precio;
    }
    return total;
  }

  mostrarOrden() {
    let productoEnOrden = "";

    for (let producto of this._productos) {
      productoEnOrden += `${producto.toString()}`;
    }

    console.log(
      `|Orden: ${
        this._idOrden
      }| Total: ${this.calcularTotal()}| Productos: ${productoEnOrden}|`
    );
  }
}

let leche = new Producto("leche", 7);
let harina = new Producto("harina", 5);
let huevo = new Producto("huevo", 10);
let queso = new Producto("queso", 30);
let azucar = new Producto("azucar", 5);

let orden1 = new Orden();
orden1.agregarProducto(leche);
orden1.agregarProducto(harina);
orden1.agregarProducto(queso);
orden1.agregarProducto(huevo);
orden1.agregarProducto(azucar);

orden1.mostrarOrden();
