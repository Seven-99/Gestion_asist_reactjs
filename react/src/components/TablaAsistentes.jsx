import React from 'react';

export default function TablaAsistentes({asistentes, onEliminar}){
    return(
        <table className='w-full bg-gray-800 rounded-lg overflow-hidden text-left'>
            <thead className='bg-gray-700'>
                <tr>
                    <th className='p-3'>DNI</th>
                    <th className='p-3'>Nombre</th>
                    <th className='p-3'>Email</th>
                    <th className='p-3'></th>
                </tr>
            </thead>

            <tbody>
                {asistentes.map(as => (
                    <tr key={as.dni} className='border-t border-gray-700'>
                        <td className='p-3'>{as.dni}</td>
                        <td className='p-3'>{as.nombre}</td>
                        <td className='p-3'>{as.email}</td>
                        <td className='p-3'>
                            <button onClick={() => onEliminar(as.dni)}
                                className='px-3 py-1 bg-red-600'>Eliminar</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}