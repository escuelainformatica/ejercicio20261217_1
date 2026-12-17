import { useState, useEffect } from 'react';
import { useRef } from 'react'; // usar useRef es un anti-patron
import { agregar, validar } from '../services/ciudad.src';
import type Ciudad from '~/model/ciudad';
import Input2 from '~/component/input2';

interface formularioPro {
    nombre: string,
    poblacion: number
}

export default function Formulario() {
    const [color, setColor] = useState<string>("white")
    const [ciudad, setCiudad] = useState<Ciudad>({ nombre: "", poblacion: 0 })
    const [validarDato, setValidarDato] = useState({ 'nombre': "", poblacion: "" });

    const refNombre = useRef<HTMLInputElement>(null);
    const refPoblacion = useRef<HTMLInputElement>(null);

    function enviar() {
        const mensajes = validar(ciudad);
        if (mensajes.poblacion != "") {
            refPoblacion.current?.focus();
        }
        if (mensajes.nombre != "") {
            refNombre.current?.focus();
        }

        setValidarDato(mensajes);
    }
    const onSeleccion = (e: React.ChangeEvent<HTMLInputElement>) => {
        setColor("white");
        const mensajes = validar(ciudad);
        console.log(mensajes);
        setValidarDato(mensajes);
    }
    const onTomaFoco = (e: React.ChangeEvent<HTMLInputElement>) => {
        setColor("grey");
    }
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const { name, value } = e.target;
        setCiudad((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const onchange = (valor:string|number,nombre:string) => {
        setCiudad({...ciudad,[nombre]:valor});
    }

    return (
        <form method="post">
            <Input2 valor={ciudad.nombre} mensaje={validarDato.nombre} nombre='nombre' onChange={onchange} ref={refNombre} />
            <Input2 valor={ciudad.poblacion} mensaje={validarDato.poblacion} nombre='poblacion' onChange={onchange} ref={refPoblacion} />

            <button type='button' onClick={enviar}>ingresar</button>
        </form>

    )
}