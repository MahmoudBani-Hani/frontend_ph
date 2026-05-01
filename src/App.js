import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./pages/Login";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Comments from "./components/Comments";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      {isLoggedIn && <Header onLogout={() => setIsLoggedIn(false)} />}

      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn ? (
              <main>
                <Comments />
                <Footer />
              </main>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/login"
          element={<Login onLogin={() => setIsLoggedIn(true)} />}
        />
      </Routes>
    </Router>
  );
}

export default App;