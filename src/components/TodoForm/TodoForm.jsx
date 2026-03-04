import styles from "./todoForm.module.css";
import React, { useState } from 'react'
import { Plus } from "lucide-react"

/** Formulario para agregar una nueva nota */
export default function TodoForm({onAgregarNota}) {
    const [textNote, setTextNote] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(textNote);

        if (textNote === "") {
            console.log("No se puede agregar vacías");
            return;
        }
        
        const newNote = {
            text : textNote,
            completed: false
        }

        fetch("http://localhost:3000/notas", {
            method : "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(newNote)
        })
        .then(response => response.json())
        .then(data => {
            onAgregarNota(data);
            setTextNote("");
        })
    }


  return (
    <div className={styles.formContainer}>
      <h4>Nueva nota</h4>
      <form onSubmit={handleSubmit}>
        <input type='text' id='nota' name='nota' value={textNote} 
            onChange={(event)=> setTextNote(event.target.value)} />
        <button type="submit">
            <Plus size={16} />
            Agregar
        </button>
      </form>
    </div>
  )
}

