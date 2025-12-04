import { useState } from 'react'
import React from 'react';

import './App.css'
import FormularioAsistente from './components/FormularioAsistente';
import TablaAsistentes from './components/TablaAsistentes';

export default function App() {
  const asistentesIniciales = [{
    dni: '25123456', nombre: 'Juan Perez', email: 'juan.perez@gmail.com'
  },
  {
    dni: '30789123', nombre: 'Ana Gomez', email: 'ana.gomez@gmail.com',
  }
];

const [asistentes, setAsistentes] = useState(asistentesIniciales);

const agregarAsistente = (nuevo) => {
  setAsistentes([...asistentes, nuevo]);
};

const eliminarAsistente = (dni) => {
  setAsistentes(asistentes.filter(a => dni !== a.dni));
};
return (
  <>
  <div className='bg-gray-900 text-white p-6'>
  <h1>Gestion de Asistentes</h1>
  </div>
  
  <div className='max-w-3xl mx-auto flex flex-col gap-8'>
  <FormularioAsistente onAgregar={agregarAsistente}/>
  </div>

  <div className='max-w-3xl mx-auto flex flex-col gap-8'>
  <TablaAsistentes asistentes={asistentes} onEliminar={eliminarAsistente}/>
  </div>
  </>
)

};


