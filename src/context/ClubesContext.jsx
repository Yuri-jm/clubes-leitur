import { createContext, useContext, useReducer, useEffect } from "react";

const ClubesContext = createContext();

const initialState = {
  clubes: [],
  carregando: true,
  erro: null,
};

function clubesReducer(state, action) {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return {
        ...state,
        clubes: action.payload,
        carregando: false,
        erro: null,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        carregando: false,
        erro: action.payload,
      };

    case "ADICIONAR_CLUBE":
      return {
        ...state,
        clubes: [...state.clubes, action.payload],
      };

    case "EXCLUIR_CLUBE":
      return {
        ...state,
        clubes: state.clubes.filter((clube) => clube.id !== action.payload),
      };

    case "EDITAR_CLUBE":
      return {
        ...state,
        clubes: state.clubes.map((clube) =>
          clube.id === action.payload.id
            ? { ...clube, ...action.payload.updates }
            : clube
        ),
      };

    default:
      return state;
  }
}

export function ClubesProvider({ children }) {
  const [state, dispatch] = useReducer(clubesReducer, initialState);

  useEffect(() => {
    fetch("/clubes.json")
      .then((response) => response.json())
      .then((data) => {
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      })
      .catch(() => {
        dispatch({
          type: "FETCH_ERROR",
          payload: "Erro ao carregar clubes.",
        });
      });
  }, []);

  const value = {
    clubes: state.clubes,
    carregando: state.carregando,
    erro: state.erro,
    adicionarClube: (clube) =>
      dispatch({ type: "ADICIONAR_CLUBE", payload: clube }),
    excluirClube: (id) =>
      dispatch({ type: "EXCLUIR_CLUBE", payload: id }),
    editarClube: (id, updates) =>
      dispatch({ type: "EDITAR_CLUBE", payload: { id, updates } }),
  };

  return (
    <ClubesContext.Provider value={value}>
      {children}
    </ClubesContext.Provider>
  );
}

export function useClubes() {
  const context = useContext(ClubesContext);
  if (!context) {
    throw new Error("useClubes deve ser usado dentro de ClubesProvider");
  }
  return context;
}
