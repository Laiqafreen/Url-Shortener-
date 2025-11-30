import React from "react";
import { Button } from "@radix-ui/themes";
import { AppRoutes } from "./shared/routes/AppRoutes";
import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("email"); // check if logged in

  return (
    <>
      {!isLoggedIn ? (
        <>
          <Button
            onClick={() => {
              navigate("/register");
            }}
            variant="classic"
            type="button"
            size="3"
            style={{ margin: 3 }}
          >
            Register
          </Button>
          <Button
            onClick={() => {
              navigate("/login");
            }}
            variant="surface"
            type="button"
            size="3"
            style={{ margin: 3 }}
          >
            Login
          </Button>
        </>
      ) : (
        <Button
          onClick={() => {
            localStorage.removeItem("email");
            navigate("/login", { replace: true });
          }}
          variant="soft"
          type="button"
          size="3"
          style={{ margin: 3 }}
        >
          Logout
        </Button>
      )}

      <AppRoutes />
    </>
  );
}

export default App;
