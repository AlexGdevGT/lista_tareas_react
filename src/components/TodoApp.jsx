import styles from "./todoApp.module.css";
import { React, useState, useEffect } from "react";
import TodoForm from "./TodoForm/TodoForm";
import { SquarePen, Trash2, SquareCheckBig, Square } from "lucide-react";
import EditNoteForm from "./EditNoteForm/EditNoteForm";
import DialogoPregunta from "./DialogoPregunta"
import { ToastContainer, toast } from 'react-toastify';

export default function TodoApp() {

  //const { notas } = props;

  const [notas, setNotas] = useState([]);
  const [notaEditandoId, setNotaEditandoId] = useState(null);
  const [idTareaEliminar, setIdTareaElimina] = useState(null);

  const [dialogoVisible, setDialogoVisible] = useState(false);
  const [respuesta, setRespuesta] = useState(null);

  const muestraDiaPregunta = (idNota) => {
    setIdTareaElimina(idNota);
    setDialogoVisible(true);
  }

  const manejarRespuesta = (respuestaUsuario) => {
    setRespuesta(respuestaUsuario);
    setDialogoVisible(false);
    console.log(respuestaUsuario);
    if (respuestaUsuario) {
      eliminarNota(idTareaEliminar);
    }
  };

  useEffect(()=>{
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/notas");
        if (!response.ok) {
          throw new Error("Error http: ${response.status}");
        }
        const data = await response.json();
        setNotas(data);
      } catch (error) {
        console.log(error);
      }

    };
    fetchData();
  }, []);

  const agregarNota = (nuevaNota) => {
    setNotas([...notas, nuevaNota]);
    toast.success("Nota Agregada", {autoClose:1000});
  }

  const eliminarNota = (id) => {
    setNotas(notas.filter(nota=> nota.id !== id));
    fetch(`http://localhost:3000/notas/${id}`, { method: "DELETE" } )
    .then((response) => {
      if (!response.ok) {
        toast.error("Error al eliminar la nota");
        throw new Error(`Error al eliminar nota: ${response.status}`);
      }
      console.log("nota eliminada correctamente");
      toast.success("Nota Eliminada", {autoClose:2000});
    })
    .catch((error)=> console.error(error));
  }

  const actualizarNota = (notaActualizada) => {
    setNotas(notas.map((nota)=> {
      return nota.id == notaActualizada.id ? notaActualizada : nota;
    }))
  }

  const marcarDesmarcar = async (notaId) => {
    try {
      const nota = notas.find((nota)=> nota.id === notaId);
      const response = await fetch (`http://localhost:3000/notas/${notaId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ completed: !nota.completed}),
        }
      );
      if (!response.ok) {
        throw new Error(`Error al actualizar la nota ${response.status}`);
      }

      const notaActualizada = await response.json();
      setNotas(notas.map((nota)=>nota.id === notaId ? notaActualizada : nota));
    } catch (error) {
      console.error(error);
    }
  };


  return (
    <>
      <h1 className={styles.titulo}>Tareas</h1>
      <TodoForm onAgregarNota={agregarNota}  />
      <ul className={styles.noteList}>
        {notas.map((nota, index) => (
          <div className={styles.row}>
            <li key={index} className={styles.noteItem}>
              <span>
                {nota.text} 
                <span className={styles.iconsChecks}>
                  {nota.completed ? 
                    (<SquareCheckBig onClick={() => marcarDesmarcar(nota.id)} />) : 
                    (<Square onClick={() => marcarDesmarcar(nota.id)} />) } 
                </span>
                
              </span>
              <div className={styles.iconsContainer}>
                <SquarePen size={18} onClick={() => setNotaEditandoId(nota.id)} /> 
                <Trash2 onClick={() => muestraDiaPregunta(nota.id)} />
              </div>
                
              
              {notaEditandoId === nota.id && (
                <EditNoteForm
                  nota={nota}
                  onEditarNota={actualizarNota}
                  onCancelar={()=> setNotaEditandoId(null)}
                />
              )}

              {dialogoVisible && (
                <DialogoPregunta
                  pregunta="¿Realmente quieres eliminar la tarea?"
                  onRespuesta={manejarRespuesta}
                />
              )}
            </li>
          </div>
        ))}
      </ul>
      
      <ToastContainer />
    </>
  );
}
