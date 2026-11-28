import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { useAuthStore } from "./store/authStore";

function Root() {

  const fetchProfile = useAuthStore(
    (state) => state.fetchProfile
  );

  React.useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return <App />;
}

ReactDOM.createRoot(
  document.getElementById("root")!
).render(

  <React.StrictMode>

    <BrowserRouter>
      <Root />
    </BrowserRouter>

  </React.StrictMode>

);