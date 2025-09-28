import React from 'react';
import { X, Check } from 'lucide-react';

const TareaComponente = ({ tarea, alCambiarEstado, alEliminar }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-3 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center gap-3">
        {/* Checkbox circular */}
        <button
          onClick={() => alCambiarEstado(tarea.id)}
          className={`w-6 h-6 cursor-pointer rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            tarea.completada
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
          }`}
        >
          {tarea.completada && <Check size={14} />}
        </button>
        
        {/* Descripción de la tarea */}
        <span
          className={`flex-1 text-gray-800 ${
            tarea.completada ? 'line-through text-gray-500' : ''
          }`}
        >
          {tarea.descripcion}
        </span>
        
        {/* Botón eliminar */}
        <button
          onClick={() => alEliminar(tarea.id)}
          className="w-8 h-8 cursor-pointer rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors duration-200"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default TareaComponente;