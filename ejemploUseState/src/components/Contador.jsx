import React from "react";
// Impotamos useState para poder trabajar con el
import { useState } from "react";

/**
 * Lo que haremos en este componente es hacer un contador por medio de useState
 */
function Contador() {
  // Definimos el estado cuenta, con el valor inicial 0
  const [cuenta, setCuenta] = useState(0);

  // Creamos una funcion para poder incrementear el valor de la cuenta
  function aumentar() {
    setCuenta(cuenta + 1); // Actualizamos el valor de cuenta por medio de su valor actual, que puede ser cualquier numero, pero le sumaremos 1
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contador React</h1>
      {/* Valor actual del contador */}
      <p>Haz echo click {cuenta} veces</p>
      {/* Ahora creamos un boton que permitira incrementar el contador */}
      <button onClick={aumentar}>
        Haz click
      </button>
      {/* Boton para reiniciar el contador */}
      <button onClick={() => setCuenta(0)} style={{marginLeft: '10px'}}>
        Reiniciar
      </button>
    </div>
  );
}

export default Contador;
