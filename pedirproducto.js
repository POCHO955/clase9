const carrito = [];

const producto1 = {
    nombre: "pantalón jeans",
    precio: 10.50
};

carrito.push(producto1);
console.log(carrito);

const producto2 = {
    nombre: "playera",
    precio: 5.50,
};

carrito.unshift(producto2);
console.log(carrito);
