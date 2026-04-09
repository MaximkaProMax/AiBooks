import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RestorePassword from "./pages/RestorePassword";

export default function App() {
  const [page, setPage] = useState<"login" | "register" | "restore">("login");

  if (page === "register") {
    return <Register onBackToLogin={() => setPage("login")} />;
  }

  if (page === "restore") {
    return <RestorePassword onBackToLogin={() => setPage("login")} />;
  }

  return (
    <Login
      onRegister={() => setPage("register")}
      onRestorePassword={() => setPage("restore")}
    />
  );
}
