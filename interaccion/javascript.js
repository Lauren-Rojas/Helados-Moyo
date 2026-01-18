"use strict"

function enviar(){

    const nom = document.getElementById("nombre").value;
    const ced = document.getElementById("cedula").value;

    const sabor = document.getElementById("sabor").value; 
    const tam = document.getElementById("tamano").value; 
    
    const canti = document.getElementById("cantidad").value; 

    const resu = document.getElementById("resultado"); 


    const precioBase = 1000;
    let precioTamano = 0;
    const costoTopping = 300;


    const checkboxes = document.querySelectorAll('input[name="toppings"]:checked');

    const seleccionados = Array.from(checkboxes).map(checkbox => checkbox.value);
    

    const numToppings = seleccionados.length;
    const toppingsTotal = numToppings * costoTopping;

    switch(tam){
        case "pequeno":
            precioTamano = (precioBase + 500);
        break;
        case "mediano":
            precioTamano = (precioBase + 1000);
        break;
        case "grande":
            precioTamano = (precioBase + 1500);
        break;
    }


    let total = (precioTamano + toppingsTotal) * canti;

    resu.innerHTML =
            `Su nombre es: ${nom} 
            <br>Su cedula es: ${ced} 
            <br>Su sabor de helado es: ${sabor} 
            <br>Su seleccion de tamaño fue: ${tam}
            <br>Su seleccion de toppings fue: ${seleccionados}
            <br>Ademas la cantidad seleccionada es: ${canti} 
            <br> Su total es de:${total}`;
}