//1. El Club de Cómputo
let amigos = ["Daniel", "Angel", "Kevin", "Benjamin", "Ingrid"];

console.log(amigos[2]);

//2. Subiendo de nivel
let inventario = [];

inventario.push("Espada");
inventario.push("Arco");
inventario.push("Escudo");

console.log(inventario);

//3. El impostor
let mascotas = ["perro", "gato", "un unicornio", "loro"];

mascotas.pop();
mascotas.pop();
mascotas.push("loro");

console.log(mascotas);

//4. Mi primer perfil
let mascota1 = {nombre: "Firulais", especie: "Perro", edad: 3};

console.log("Mi mascota se llama " + mascota1.nombre + " y tiene " + mascota1.edad + " años");

//5. Cumpleaños feliz
let mascota2 = {nombre: "Firulais", especie: "Perro", edad: 3};

mascota2.edad = mascota2.edad + 1;

console.log("Mi mascota se llama " + mascota2.nombre + " y tiene " + mascota2.edad + " años");

//6. Agregando características
let mascota3 = {nombre: "Firulais", especie: "Perro", edad: 3};

mascota3.color = "Café";

console.log(mascota3);

//7. Lista de compras
let precios1 = [10, 20, 30, 40];

let total = 0;

precios1.forEach(precio => {
    total += precio;
});

console.log("Total:", total);

//8. ¿Está en la lista?
let materias = ["Matemática", "Ciencias", "Programación", "Inglés"];

if (materias.includes("Programación")) {
    console.log("Programación está en la lista");
} else {
    console.log("Programación no está en la lista");
}

//9. El inventario de la tienda
let producto1 = {nombre: "Laptop", precio: 800, stock: 10};

delete producto1.stock;

console.log(producto1);

//10. Extrayendo secretos
let producto2 = {nombre: "Laptop", precio: 800};

console.log(Object.keys(producto2));

//11. El filtro de la disco
let edades = [14, 17, 19, 22, 15, 30];

let mayores = edades.filter(edad => edad >= 18);

console.log(mayores);

//12. Precios con IVA
let precios2 = [100, 250, 500, 1000];

    // Dentro del .map(), utilizando Number y .toFixed se redondea a 2 decimales
let preciosConIVA = precios2.map(precio => Number((precio * 1.13).toFixed(2)));

console.log(preciosConIVA);

//13. Buscador de alumnos
let alumnos1 = [{nombre: "Juan", nota: 5}, {nombre: "María", nota: 9}, {nombre: "Pedro", nota: 7}];

let aprobado = alumnos1.find(alumno => alumno.nota >= 6);

console.log(aprobado);

//14. Formateador de Datos
let alumnos2 = [{nombre: "Juan", nota: 5}, {nombre: "María", nota: 9}, {nombre: "Pedro", nota: 7}];

alumnos2.forEach(alumno => {
    console.log("Alumno: " + alumno.nombre + " - Nota: " + alumno.nota);
});

//15. Mi primera petición web
fetch("https://jsonplaceholder.typicode.com/todos/1")
.then(respuesta => respuesta.json())
.then(datos => {
    console.log(datos);
})
.catch(error => console.log(error));

//16. Filtrando la API
fetch("https://jsonplaceholder.typicode.com/todos/1")
.then(respuesta => respuesta.json())
.then(datos => {
    console.log(datos.title);
})
.catch(error => console.log(error));

//17. Cazador de Pokémons
fetch("https://pokeapi.co/api/v2/pokemon/ditto")
.then(respuesta => respuesta.json())
.then(pokemon => {
    console.log("Nombre:", pokemon.name);
    console.log("Peso:", pokemon.weight);
})
.catch(error => console.log(error));

//18. La Agenda Telefónica
let contactos = [{nombre: "Carlos", telefono: "6971-5383"}, {nombre: "Ana", telefono: "6301-1816"}, {nombre: "Luis", telefono: "1901-5419"}];

console.log(contactos[1].telefono);

//19. El validador de stock
let carrito = {nombreProducto: "Mouse", cantidad: 5};

if (carrito.cantidad > 0) {
    console.log("Compra exitosa");
} else {
    console.log("Producto agotado");
}

//20. Proyecto Integrador Corto
fetch("https://jsonplaceholder.typicode.com/users")
.then(respuesta => respuesta.json())
.then(usuarios => {

    usuarios.forEach(usuario => {
        console.log(usuario.name);
    });

})
.catch(error => console.log(error));