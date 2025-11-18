import { createContext, useReducer, useEffect } from "react";
import axios from "axios";
import { ListApi, UserModel } from "@app/js/app.types";

// Estado e ações
export interface UserState {
  users: UserModel[];
  currentPage: number;
  totalPages: number;
  loading: boolean;
}

export type UserAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_USERS"; payload: ListApi<UserModel> }
  | { type: "SET_PAGE"; payload: number };

export const initialState: UserState = {
  users: [],
  currentPage: 1,
  totalPages: 1,
  loading: false,
};

// Reducer
export function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_USERS":
      return {
        ...state,
        users: action.payload.rows,
        totalPages: action.payload.totalPages,
      };
    case "SET_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}

// Contexto
interface UserContextType {
  state: UserState;
  dispatch: React.Dispatch<UserAction>;
}

export const UserContext = createContext<UserContextType | null>(null);

// Provider
export function UserProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  useEffect(() => {
    const fetchUsers = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const { data } = await axios.get<ListApi<UserModel>>(
          `http://localhost:8080/api/users?page=${state.currentPage}`
        );
        dispatch({ type: "SET_USERS", payload: data });
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };

    fetchUsers();
  }, [state.currentPage]);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}
