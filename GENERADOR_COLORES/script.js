const body = document.body;
const textoColor = document.getElementById('color-container');
const btn = document.getElementById('cambio');

//array con los caracteres que pueden formar un color
let HEX_CARACTERES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

//generamos un indice aleatorio
function obtenerIndiceAleatorio(HEX_CARACTERES){

    return Math.floor (Math.random() * HEX_CARACTERES.length);
}

//añadimos 6 caracteres al # para formar el color aleatorio. 
function generarColorHex(){
    let color = "#";

    for(let i = 0; i<6; i++){
        
        const indice = obtenerIndiceAleatorio(HEX_CARACTERES);
        const caracterAleatorio = HEX_CARACTERES[indice];
        
        color+=caracterAleatorio;
    }

    return color;
}

//creamos una funcion para cambiar el color al estilo del body

function cambiarColor(){

    const nuevoColor = generarColorHex();

    body.style.backgroundColor = nuevoColor;

    textoColor.textContent = `COLOR: ${nuevoColor}`;
}

//añadimos el evento de click al boton para generar el color aleatorio

btn.addEventListener('click', cambiarColor);