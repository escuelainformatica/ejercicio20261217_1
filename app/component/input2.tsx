import { useState, useEffect } from 'react';
import { useRef,type Ref } from 'react'; // usar useRef es un anti-patron
import { agregar, validar } from '../services/ciudad.src';
import type Ciudad from '~/model/ciudad';


interface Input2Prop {
    valor:string|number,    
    nombre:string,
    mensaje:string,
    onChange:(valor:string|number,nombre:string)=> void
    ref?: Ref<HTMLInputElement>;
}

export default function Input2({valor,nombre,mensaje,onChange,ref}:Input2Prop) {

    const [valorReactivo,setValorReactivo]=useState<string|number>(valor);

    useEffect(() => {
        onChange(valorReactivo,nombre);
    }, [valorReactivo]); //

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {  value } = e.target;
        setValorReactivo(value);
    };
    return (
        <>
            {nombre}:
            <input type="text" value={valorReactivo} onChange={handleChange} ref={ref}
               /><span style={{ color: "red" }}>{mensaje}</span><br />
        </>
    )
}