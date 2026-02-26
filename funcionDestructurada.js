const celular={
    marca:"samsung",
    propietario:{
        nombre:"carlos",
        edad:18,
    }
}    

function mostrarNombreEdad({propietario:{nombre,edad}}){
    return `Nombre ${nombre}, 
    Edad ${edad}`
}
let nombre=mostrarNombreEdad(celular);
console.log(nombre)


function mostrarPropietario({nombre,edad}){
    return `Nombre ${nombre}, 
    Edad ${edad}`
}
let pro=mostrarPropietario(celular.propietario);
console.log(pro)