import type Ciudad from "~/model/ciudad";

function agregar(ciudad: Ciudad):void {
    // no hace nada
}

interface validarProp {
    nombre:string,
    poblacion:string
}


function validar(ciudad:Ciudad):validarProp {
    var resultado:validarProp={nombre:"",poblacion:""};
    if(ciudad.nombre=="") {
        resultado.nombre="Nombre vacio";
    }
    if(ciudad.poblacion<=0) {
        resultado.poblacion="Poblacion no puede ser 0 o inferior a cero";
    }


    return resultado;

}
export {agregar,validar};