import { useState } from "react";
import {Link}  from "react-router-dom";
function CrearProducto() {

    const [producto, setProducto] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        stock: "",
        categoria: "",
        estado: ""
    })

    async function crearProducto(e) {
        e.preventDefault();
        await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/productos', {
            method: 'POST',
            headers: {
                "content-type": "application/json",
                apiKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            },
            body: JSON.stringify({ nombre: producto.nombre, descripcion: producto.descripcion, precio: producto.precio, stock: producto.stock, categoria: producto.categoria, estado: producto.estado })
        })
    }

  return (
    <div>
      <h1>Crear Producto</h1>
      <div>
        <form action="" onSubmit={crearProducto}>
          <label htmlFor="nombre">Nombre</label>
          <input type="text" name="nombre" value={producto.nombre} onChange={(e) => setProducto({ ...producto, nombre: e.target.value })} />
          <label htmlFor="descripcion">Descripcion</label>
          <input type="text" name="descripcion" value={producto.descripcion} onChange={(e) => setProducto({ ...producto, descripcion: e.target.value })} />
          <label htmlFor="precio">Precio</label>
          <input type="text" name="precio" value={producto.precio} onChange={(e) => setProducto({ ...producto, precio: e.target.value })} />
          <label htmlFor="stock">Stock</label>
          <input type="text" name="stock" value={producto.stock} onChange={(e) => setProducto({ ...producto, stock: e.target.value })} />
          <label htmlFor="categoria">Categoria</label>
          <input type="text" name="categoria" value={producto.categoria} onChange={(e) => setProducto({ ...producto, categoria: e.target.value })} />
          <label htmlFor="estado">Estado</label>
          <input type="text" name="estado" value={producto.estado} onChange={(e) => setProducto({ ...producto, estado: e.target.value })} />
          <button type="submit">Crear</button>
        </form>
      </div>
        <Link to="/"><button>Volver a Productos</button></Link>
    </div>
  )
}   

export default CrearProducto
