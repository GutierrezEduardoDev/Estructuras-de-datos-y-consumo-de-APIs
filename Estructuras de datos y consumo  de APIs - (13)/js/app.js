//13. Buscador de alumnos
let alumnos1 = [{nombre: "Juan", nota: 5}, {nombre: "María", nota: 9}, {nombre: "Pedro", nota: 7}];

let aprobado = alumnos1.find(alumno => alumno.nota >= 6);

console.log(aprobado);
