import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Productos from "./components/Productos";
import CrearProducto from "./components/CrearProducto";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Productos />} />
          <Route path="/crearProducto" element={<CrearProducto />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;