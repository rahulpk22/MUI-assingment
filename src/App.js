import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";

import PrivateRoute from "./components/PrivateRoute";

import "./App.css";

function App() {
  return (
    <Routes>

      {/* Login */}

      <Route path="/" element={<Login />} />

      {/* Dashboard */}

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Products */}

      <Route
        path="/products"
        element={
          <PrivateRoute>
            <Products />
          </PrivateRoute>
        }
      />

      {/* Categories */}

      <Route
        path="/categories"
        element={
          <PrivateRoute>
            <Categories />
          </PrivateRoute>
        }
      />

    </Routes>
  );
}

export default App;