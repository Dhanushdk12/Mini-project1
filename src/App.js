import "./App.css";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./bank/home";
import CreateAccount from "./bank/createacct";
import Deposit from "./bank/deposite";
import Withdraw from "./bank/withdraw";
import AllData from "./bank/alldata";
import Login from "./bank/login";

function App() {
  const [accounts, setAccounts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

 useEffect(() => {
    const data = JSON.parse(localStorage.getItem("accounts"));
    if (data) setAccounts(data);
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>
      <div className="app">

        {isLoggedIn && (
          <nav className="navbar">
            <div className="nav-left">
              <Link to="/"><button>Home</button></Link>
              <Link to="/create"><button>Create Account</button></Link>
              <Link to="/deposit"><button>Deposit</button></Link>
              <Link to="/withdraw"><button>Withdraw</button></Link>
              <Link to="/all"><button>All Data</button></Link>
              <button onClick={logout}>Logout</button>
            </div>
            <div className="nav-right">
              <h2>DK Bank</h2>
            </div>
          </nav>
        )}

        <Routes>
          <Route
            path="/login"
            element={
              isLoggedIn
                ? <Navigate to="/" />
                : <Login setIsLoggedIn={setIsLoggedIn} />
            }
          />

          <Route
            path="/"
            element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
          />

          <Route
            path="/create"
            element={
              isLoggedIn
                ? <CreateAccount accounts={accounts} setAccounts={setAccounts} />
                : <Navigate to="/login" />
            }
          />

          <Route
            path="/deposit"
            element={
              isLoggedIn
                ? <Deposit accounts={accounts} setAccounts={setAccounts} />
                : <Navigate to="/login" />
            }
          />

          <Route
            path="/withdraw"
            element={
              isLoggedIn
                ? <Withdraw accounts={accounts} setAccounts={setAccounts} />
                : <Navigate to="/login" />
            }
          />

          <Route
            path="/all"
            element={
              isLoggedIn
                ? <AllData accounts={accounts} />
                : <Navigate to="/login" />
            }
          />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;