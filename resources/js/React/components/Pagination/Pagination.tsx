import { useContext, useMemo } from "react";
import { UserContext } from "../../providers/UserProvider/UserProvider";

export default function Pagination() {
  const context = useContext(UserContext);
  if (!context) return null;

  const { state, dispatch } = context;
  const { currentPage, totalPages } = state;

  const pages = useMemo(() => {
    const out: number[] = [];
    for (let i = 1; i <= totalPages; i++) out.push(i);
    return out;
  }, [totalPages]);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    dispatch({ type: "SET_PAGE", payload: page });
  };

  return (
    <div className="pagination">
      <ul className="pagination justify-content-center">
        {pages.map((p) => (
          <li key={p} className={`page-item ${p === currentPage ? "active" : ""}`}>
            <button
              className="page-link"
              aria-current={p === currentPage ? "page" : undefined}
              onClick={() => goToPage(p)}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
