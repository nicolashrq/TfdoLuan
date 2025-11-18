import { createRoot } from "react-dom/client";
import { ComponentType } from "react";
import '@app/css/app.css';
import { UserProvider } from "./React/providers/UserProvider/UserProvider";

(async () => {
  const element = document.getElementById("app");
  if (!element) return console.log("No app react wrapper");

  const componentName = element.dataset.component || "Users";
  const key = `./React/Pages/${componentName}/${componentName}.tsx`;
  const modules = import.meta.glob("./React/Pages/*/*.tsx");
  const loader = modules[key];
  if (!loader) throw new Error(`Componente não encontrado: ${key}`);

  const mod = await loader() as any;
  const Component = (mod.default ?? mod[componentName]) as ComponentType;

  // Renderizando com UserProvider
  const ComponentWithProvider = () => (
    <UserProvider>
      <Component />
    </UserProvider>
  );

  createRoot(element).render(<ComponentWithProvider />);
})();
