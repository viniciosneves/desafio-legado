import React, { useRef } from "react";
import { useNotas } from "../../contexts/NotasContext.jsx";
import "./estilo.css";

function FormularioCadastro() {
  const { categorias, adicionarNota } = useNotas();
  const tituloRef = useRef(null);
  const textoRef = useRef(null);
  const categoriaRef = useRef(null);

  function criarNota(evento) {
    evento.preventDefault();
    evento.stopPropagation();
    
    const titulo = tituloRef.current.value;
    const texto = textoRef.current.value;
    const categoria = categoriaRef.current.value;
    
    adicionarNota(titulo, texto, categoria);
    
    // Limpar os campos após criar a nota
    tituloRef.current.value = "";
    textoRef.current.value = "";
    categoriaRef.current.value = "Sem Categoria";
  }

  return (
    <form className="form-cadastro" onSubmit={criarNota}>
      <select
        ref={categoriaRef}
        className="form-cadastro_input"
        defaultValue="Sem Categoria"
      >
        <option>Sem Categoria</option>

        {categorias.map((categoria, index) => {
          return <option key={index} >{categoria}</option>;
        })}
      </select>
      <input
        ref={tituloRef}
        type="text"
        placeholder="Título"
        className="form-cadastro_input"
      />
      <textarea
        ref={textoRef}
        rows={15}
        placeholder="Escreva sua nota..."
        className="form-cadastro_input"
      />
      <button className="form-cadastro_input form-cadastro_submit">
        Criar Nota
      </button>
    </form>
  );
}

export default FormularioCadastro;
