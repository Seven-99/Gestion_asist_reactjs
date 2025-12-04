import React from 'react'
import { useState } from "react";

export default function FormularioAsistente({
    onAgregar
}){
    const [dni, setDni] = useState("");
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!dni || !nombre || !email){
            alert("Todos los campos son obligatorios");
            return;
        }

        onAgregar({dni, nombre, email});
        setDni("");
        setNombre("");
        setEmail("");
    };

    return(
        <form onSubmit={handleSubmit} 
            className='bg-gray-800 p-4 rounded-lg shadow-md flex-gap-4'>
            <input type="text"
                placeholder="DNI"
                value={dni}
                onChange={e => setDni(e.target.value)} />
            <input type="text"
                placeholder="Nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)} />
            <input type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)} />

                <button type="submit"
                    className='px-4 py-2 bg-blue-600 hover:bg-blue-800 rounded text-white font-semibold'></button>
        </form>
    )
}