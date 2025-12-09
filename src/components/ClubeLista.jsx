import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useClubes } from "../context/ClubesContext";

export default function ClubeLista() {
  const { clubes, excluirClube, carregando, erro } = useClubes();
  const [modalAberto, setModalAberto] = useState(false);
  const [idParaExcluir, setIdParaExcluir] = useState(null);

  const pedirConfirmacao = (id) => {
    setModalAberto(true);
    setIdParaExcluir(id);
  };

  const confirmarExclusao = () => {
    if (idParaExcluir) {
      excluirClube(idParaExcluir);
    }
    setModalAberto(false);
    setIdParaExcluir(null);
  };

  const cancelarExclusao = () => {
    setModalAberto(false);
    setIdParaExcluir(null);
  };

  if (carregando) {
    return <p>Carregando clubes...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }

  return (
    <div>
      <h1>Clubes de Leitura</h1>

      <nav style={{ marginBottom: "16px" }}>
        <NavLink
          to="/"
          style={{ marginRight: "12px" }}
          className={({ isActive }) => (isActive ? "ativo" : "")}
        >
          Lista de Clubes
        </NavLink>

        <NavLink
          to="/adicionar"
          className={({ isActive }) => (isActive ? "ativo" : "")}
        >
          Adicionar Novo Clube
        </NavLink>
      </nav>

<div>
  {clubes.map((clube) => (
    <div key={clube.id} className="clube-card">
      <div className="clube-nome">{clube.nome}</div>

      <div>
        <NavLink to={`/clube/${clube.id}`}>
          <button className="btn btn-detalhes">Ver detalhes</button>
        </NavLink>

        <button
          onClick={() => pedirConfirmacao(clube.id)}
          className="btn btn-excluir"
        >
          Excluir
        </button>
      </div>
    </div>
  ))}
</div>

      {modalAberto && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "260px",
              textAlign: "center",
            }}
          >
            <p>Tem certeza que deseja excluir este clube?</p>

            <button
              onClick={confirmarExclusao}
              style={{
                marginRight: "10px",
                background: "red",
                color: "white",
                padding: "6px 12px",
                borderRadius: "4px",
              }}
            >
              Sim, excluir
            </button>

            <button
              onClick={cancelarExclusao}
              style={{
                padding: "6px 12px",
                borderRadius: "4px",
                background: "#ccc",
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
