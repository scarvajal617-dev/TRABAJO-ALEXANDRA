const carro={
    marca:"renault",
    propietario:{
        nombre:"carlos",
        edad:18,
    }
}

 console.log(carro);
 const {propietario:{nombre,edad}}=carro;
 console.log(nombre);
 console.log(edad);