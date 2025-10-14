import React from "react";
import { useNotas } from "../../contexts/NotasContext.jsx";
import CardNota from "../CardNota";
import "./estilo.css";

function ListaDeNotas() {
  const { notas, apagarNota } = useNotas();

  return (
    <ul className="lista-notas">
      {notas.map((nota, index) => {
        return (
          <li className="lista-notas_item" key={index}>
            <CardNota 
              indice={index}
              apagarNota={apagarNota}
              titulo={nota.titulo} 
              texto={nota.texto}
              categoria={nota.categoria}
            />
          </li>
        );
      })}
    </ul>
  );
}

export default ListaDeNotas;
