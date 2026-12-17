import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import socket from "./socket/socket";

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    socket.disconnect();
    setIsAuth(false);
  };

  useEffect(() => {
    const onUnauthorized = () => {
      localStorage.removeItem("user");
      socket.disconnect();
      setIsAuth(false);
    };

    window.addEventListener("auth:unauthorized", onUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized);
  }, []);

  return isAuth ? (
    <Dashboard onLogout={handleLogout} />
  ) : (
    <Login onLogin={() => setIsAuth(true)} />
  );
}

export default App;
