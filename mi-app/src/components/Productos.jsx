import { useEffect, useState } from "react";
import {Link} from "react-router-dom";
function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/productos", {
      headers: {
        apiKey:
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
      },
    })
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);


  /*
  products --> nombre, descripcion, precio, stock, categoria, estado
   */

  return (
    <div className="productos">
      <h1>Productos</h1>
      <div className="productos-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripcion</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoria</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>{producto.nombre}</td>
                <td>{producto.descripcion}</td>
                <td>{producto.precio}</td>
                <td>{producto.stock}</td>
                <td>{producto.categoria}</td>
                <td>{producto.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        <Link to="/crearProducto"><button>Crear Producto</button></Link>
    </div>
  );
}

export default Productos;
