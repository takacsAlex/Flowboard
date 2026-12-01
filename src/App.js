import Background from "./assets/background/background";
import Router from "./pages/router.jsx";
import { BrowserRouter } from "react-router-dom";
import { CookiesProvider } from "react-cookie";
import { useEffect } from 'react';

function App() {
  var text = [];

  useEffect(() => {
    fetch('/locales/en/auth.json')
      .then((res) => res.json())
      .then((data) => {
        text[0] = data;
      });
  }, []);

  return(
    <>
      <Background />
      <CookiesProvider>
      <BrowserRouter>
      <Router />
      </BrowserRouter>
      </CookiesProvider>
    </>
  );
}

export default App;
