import React, { useRef } from "react";
import { useNotas } from "../../contexts/NotasContext.jsx";
import "./estilo.css";

function ListaDeCategorias() {
  const { categorias, adicionarCategoria } = useNotas();
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const valorCategoria = inputRef.current.value;
    if (valorCategoria.trim()) {
      adicionarCategoria(valorCategoria);
      inputRef.current.value = "";
    }
  }
  
  return (
    <section className="lista-categorias">
      <ul className="lista-categorias_lista">
        {categorias.map((categoria, index) => {
          return (
            <li key={index} className="lista-categorias_item">
              {categoria}
            </li>
          );
        })}
      </ul>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          className="lista-categorias_input"
          placeholder="Adicionar Categoria"
        />
      </form>
    </section>
  );
}

export default ListaDeCategorias;
