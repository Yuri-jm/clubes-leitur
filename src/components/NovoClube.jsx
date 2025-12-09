import { useReducer } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useClubes } from "../context/ClubesContext";

export default function NovoClube() {
  const { adicionarClube } = useClubes();
  const navigate = useNavigate();

  const initialState = { nome: "", erro: "" };

  function reducer(state, action) {
    switch (action.type) {
      case "SET_NOME":
        return { ...state, nome: action.payload, erro: "" };
      case "ERRO":
        return { ...state, erro: action.payload };
      case "RESET":
        return initialState;
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (state.nome.trim().length < 3) {
      dispatch({ type: "ERRO", payload: "O nome deve ter ao menos 3 caracteres." });
      return;
    }

    adicionarClube({
      id: Date.now().toString(),
      nome: state.nome.trim(),
    });

    dispatch({ type: "RESET" });
    navigate("/");
  };

  return (
    <div className="form-container">
      <h1>Novo Clube</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do clube"
          value={state.nome}
          className="form-input"
          onChange={(e) =>
            dispatch({ type: "SET_NOME", payload: e.target.value })
          }
        />

        {state.erro && (
          <p style={{ color: "red", marginBottom: "10px" }}>{state.erro}</p>
        )}

        <button className="btn-submit" type="submit">
          Adicionar
        </button>
      </form>

      <Link to="/" className="voltar-link">
        Voltar para a lista
      </Link>
    </div>
  );
}
