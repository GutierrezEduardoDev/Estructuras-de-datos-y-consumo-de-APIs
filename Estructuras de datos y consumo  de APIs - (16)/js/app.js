//16. Filtrando la API
fetch("https://jsonplaceholder.typicode.com/todos/1")
.then(respuesta => respuesta.json())
.then(datos => {
    console.log(datos.title);
})
.catch(error => console.log(error));
