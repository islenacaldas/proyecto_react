import React from "react";
import img1 from "../assets/imagenes/img1.png"
import "../assets/estilos/estilos.css"

export function Servicio(){
    return <div className="contenedor-servicio">
        <img src={img1} className="imagen-servicio" alt='fotografia' width={100} height={100}/>
        <div className="texto-servicio">
            <p className="producto">producto</p>
            <p className="descripcion producto">  perferendis inventore! Quo nobis inventore, quia provident facere adipisci nihil.lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus distinctio aperiam harum non a veniam, modi repellendus amet itaque quidem perferendis inventore! Quo nobis inventore, quia provident facere adipisci nihil.lorem Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus distinctio aperiam harum non a veniam, modi repellendus amet itaque quidem perferendis inventore! Quo nobis inventore, quia provident facere adipisci nihil.lorem </p>
        </div>

    </div>
}