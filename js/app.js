import Libro  from "./libro.js";

// arreglo de libros
const arrayLibros = [];

let $txtTitulo = document.querySelector("#txt-titulo");
let $txtAutor = document.querySelector("#txt-autor");
let $txtEditorial = document.querySelector("txt-editorial");
let $txtIdioma = document.querySelector("#idiomas");
let btnAgregar = document.querySelector("#btn-secondary");

btnAgregar.addEventListener("clic", ()=>{
    const datosValidos = validarDatos()

    if(datosValidos){
        preventDefault();//para evitar el comportamiento por default de refrescar
        const libro1 = new Libro($txtTitulo.value,$txtAutor.value,$txtEditorial.value,$txtIdioma.value);
    
        // add el objeto
        arrayLibros.push(libro1);

    }else{
        

    }


})


arrayLibros.forEach((Libro)=>{
    console.log(Libro);
})


function mostrarLibrosTabla(){
    const $tbody = document.querySelector("tbody");
}

function validarDatos(){
    let mensaje = "";
    if($txtAutor.value === "") {
        mensaje = "Ingrese un titulo";
        return false;
    }else if($txtAutor.value === ""){
        mensaje = "Ingrese un autor"
        return false;
    }else if($txtEditorial.value === ""){
        mensaje = "Ingrese una Editorial"
        return false;
    }else{
        return true;   
    }

  

}
