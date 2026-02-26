const persona={
    nombre:"carlos",
    profesion:"estudiante"
}
function mostrarNombreProfesion(per){
    return `Nombre: ${per.nombre},
    Profesion: ${per.profesion}`
}
let profesionsita=mostrarNombreProfesion(persona);
console.log(profesionsita);