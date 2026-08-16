import React from "react";
import "../assets/estilos/estilos.css"

export function Servicio(props){
    return <div className="contenedor-servicio">
        <img src={props.imagen} className="imagen-servicio" alt='fotografia' width={100} height={100}/>
        <div className="texto-servicio">
            <p className="producto">{props.titulo}</p>
            <p className="descripcion-producto"> {props.descripcion}</p>
        </div>
    </div>
}