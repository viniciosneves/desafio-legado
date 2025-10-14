import React from "react";
import ListaDeNotas from "./components/ListaDeNotas";
import FormularioCadastro from "./components/FormularioCadastro";
import ListaDeCategorias from "./components/ListaDeCategorias";
import { NotasProvider } from "./contexts/NotasContext.jsx";
import "./assets/App.css";
import "./assets/index.css";

function App() {
  return (
    <NotasProvider>
      <section className="conteudo">
        <FormularioCadastro />
        <main className="conteudo-principal">
          <ListaDeCategorias />
          <ListaDeNotas />
        </main>
      </section>
    </NotasProvider>
  );
}

export default App;
