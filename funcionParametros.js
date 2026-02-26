let nombre="carlos";
let edad= 18;

function nombreApellido(nombre,edad){
    let mensaje= (`hola ${nombre} tienes ${edad} años`);
    return(mensaje);  
}
console.log(nombreApellido(nombre,edad));