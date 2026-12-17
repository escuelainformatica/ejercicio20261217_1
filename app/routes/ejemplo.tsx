import { useRef } from 'react'; // usar useRef es un anti-patron


export default function Ejemplo() {

      const labelRef = useRef<HTMLLabelElement>(null);

    function clickBoton() {
        labelRef.current?.setHTMLUnsafe("<h1>titulo</h1>");
    }
    return (
        <>
        <button onClick={clickBoton}>cambiar</button><br/>

        <label ref={labelRef}></label><br/>
        </>
    )
}