import { useContext } from "react";
import { UserContext } from "../../providers/UserProvider/UserProvider";
import Pagination from "../../components/Pagination/Pagination";

export default function Users() {
  const context = useContext(UserContext);
  if (!context) return <p>Provider não encontrado</p>;

  const { state } = context;
  const { users, loading } = state;

  if (loading) return <p>Carregando usuários...</p>;

  return (
    <div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <Pagination />
    </div>
  );
}
