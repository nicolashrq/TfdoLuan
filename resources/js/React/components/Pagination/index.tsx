import { useContext } from "react";
import { UserContext } from "../../providers/UserProvider/UserProvider";

export default function Pagination() {
  const context = useContext(UserContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div style={{ display: "flex", gap: 10 }}>
      <button
        disabled={state.currentPage === 1}
        onClick={() => dispatch({ type: "SET_PAGE", payload: state.currentPage - 1 })}
      >
        Voltar
      </button>

      <span>
        Página {state.currentPage} / {state.totalPages}
      </span>

      <button
        disabled={state.currentPage === state.totalPages}
        onClick={() => dispatch({ type: "SET_PAGE", payload: state.currentPage + 1 })}
      >
        Avançar
      </button>
    </div>
  );
}
