import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Servicio } from './componentes/servicio'


const servicioSena=[
  { id: 1, imagen: "/imagenes/img1.png", titulo: "Formación Profesional Integral", descripcion: "De acuerdo con el Estatuto de la formación profesional del SENA, la Formación profesional integral gratuita que imparte el SENA, se orienta al desarrollo de conocimientos técnicos, tecnológicos y de actitudes y de valores para la convivencia social, que le permiten a la persona desempeñarse en una actividad productiva. Esta formación implica el dominio operacional e instrumental de una ocupación determinada, la apropiación de un saber técnico y tecnológico integrado a ella, y la capacidad de adaptación dinámica a los cambios constantes de la productividad." },
]




function App() {
  return <div className='App'>
    <h1>hello hello</h1>
    {
      servicioSena.map(
        item=>(<Servicio 
        key= { item.id}
        imagen={item.imagen}
        titulo={item.titulo}
        descripcion={item.descripcion}
        />)
      )
    }
    <Servicio/>
  </div>
}

export default App
