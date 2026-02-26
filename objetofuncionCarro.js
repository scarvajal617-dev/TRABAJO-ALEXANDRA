const carro={
    marca:"renault",
    propietario:{
        nombre:"carlos",
        edad:18,
    }
}
function mostrarCarro(car){
    return `Marca ${car.marca},
    Propietario ${car.propietario.nombre},` 
}
let carrito=mostrarCarro(carro);
console.log(carrito);
