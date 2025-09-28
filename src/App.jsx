import React, { useState } from 'react';
import { Plus } from 'lucide-react'; 
import TareaComponente from './componentes/TareaComponente';

const App = () => {
  /*    variable    funcion          estado inicial(arreglo vacio) */
  const [tareas, establecerTareas] = useState([]);
  const [nuevaDescripcionTarea, establecerNuevaDescripcionTarea] = useState('');

  // Obtener fecha actual formateada
  const obtenerFechaActual = () => {
    const hoy = new Date();
    const opciones = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return hoy.toLocaleDateString('es-ES', opciones);
  };

  // Agregar nueva tarea
  const agregarTarea = () => {
    //Si no la descripcion de la tarea esta vacia
    if (nuevaDescripcionTarea.trim() === '') return;
    
    const nuevaTarea = {
      id: Date.now(),
      descripcion: nuevaDescripcionTarea.trim(),
      completada: false,
      fechaCreacion: new Date()
    };
    
    //Usar el operador spread para agregar la nueva tarea junto con las anteriores
    establecerTareas([...tareas, nuevaTarea]);
    establecerNuevaDescripcionTarea(''); //Borrar el texto del input
  };

  // Marcar tarea como completada/incompleta
  const cambiarEstadoTarea = (id) => {
    establecerTareas(tareas.map(tarea =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  // Eliminar tarea
  const eliminarTarea = (id) => {
    establecerTareas(tareas.filter(tarea => tarea.id !== id));
  };

  // Manejar Enter en el input
  const manejarPresionTecla = (evento) => {
    if (evento.key === 'Enter') {
      agregarTarea();
    }
  };

  // Estadísticas
  const tareasCompletadas = tareas.filter(tarea => tarea.completada).length;
  const totalTareas = tareas.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto p-6">
        {/* Encabezado con fecha */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Lista de Tareas</h1>
          <p className="text-lg text-gray-600 capitalize">{obtenerFechaActual()}</p>
          {totalTareas > 0 && (
            <p className="text-sm text-gray-500 mt-2">
              {tareasCompletadas} de {totalTareas} tareas completadas
            </p>
          )}
        </div>

        {/* Formulario para agregar tarea */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
          <div className="flex gap-3">
            <input
              type="text"
              value={nuevaDescripcionTarea}
              onChange={(evento) => establecerNuevaDescripcionTarea(evento.target.value)}
              onKeyPress={manejarPresionTecla}
              placeholder="Escribe una nueva tarea..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={agregarTarea}
              className="bg-blue-500 cursor-pointer hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors duration-200 font-medium"
            >
              <Plus size={18} />
              Agregar
            </button>
          </div>
        </div>

        {/* Lista de tareas */}
        <div>
          {/*Si no hay tareas */}
          {tareas.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Plus size={48} className="mx-auto opacity-50" />
              </div>
              <p className="text-gray-500 text-lg">No hay tareas todavía</p>
              <p className="text-gray-400">Agrega tu primera tarea usando el botón de arriba</p>
            </div>
          ) : (
            <>
              {/* Tareas pendientes */}
              {tareas.filter(tarea => !tarea.completada).length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-700 mb-3">Pendientes</h2>
                  {tareas
                    .filter(tarea => !tarea.completada)
                    .map(tarea => (
                      <TareaComponente
                        key={tarea.id}
                        tarea={tarea}
                        alCambiarEstado={cambiarEstadoTarea}
                        alEliminar={eliminarTarea}
                      />
                    ))}
                </div>
              )}

              {/* Tareas completadas */}
              {tareas.filter(tarea => tarea.completada).length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-700 mb-3">Completadas</h2>
                  {tareas
                    .filter(tarea => tarea.completada)
                    .map(tarea => (
                      <TareaComponente
                        key={tarea.id}
                        tarea={tarea}
                        alCambiarEstado={cambiarEstadoTarea}
                        alEliminar={eliminarTarea}
                      />
                    ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;