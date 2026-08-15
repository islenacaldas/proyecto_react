import React from "react";
import img1 from "../assets/imagenes/img1.png"

export function Servicio(){
    return <div className="contenedor-servicio">
        <img src={img1} className="imagen-servicio" alt='fotografia' width={100} height={100}/>
        <div className="texto-servicio">
            <p className="producto">producto</p>
            <p className="descripcion producto">descripcion de producto</p>
        </div>

    </div>
}