import React, { useState } from 'react';

function DialogoPregunta({ pregunta, onRespuesta }) {
  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(38, 38, 38, 0.25)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <div style={{
        backgroundColor: 'white',
        color: 'black',
        padding: '20px',
        borderRadius: '8px',
        minWidth: '300px',
        textAlign: 'center',
      }}>
        <p>{pregunta}</p>
        <button onClick={() => onRespuesta(true)} style={{ marginRight: '10px' }}>Sí</button>
        <button onClick={() => onRespuesta(false)}>No</button>
      </div>
    </div>
  );
}

export default DialogoPregunta;