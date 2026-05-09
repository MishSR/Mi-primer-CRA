import logo from './logo.svg';
import './App.css';

function App() {
  const productos = [
    { id: 1, nombre: 'Funda para celular', precio: 200, stock: 10, imagen: "https://m.media-amazon.com/images/I/71IdlE1b4CL.jpg", descripcion: "Funda resistente para celular" },
    { id: 2, nombre: 'Audífonos inalámbricos', precio: 1500, stock: 5, imagen: "https://www.redlemon.com.mx/cdn/shop/files/01_5e828ea6-d3bf-4815-8065-930f90d1a62f.jpg", descripcion: "Audífonos Bluetooth de alta calidad" },
    { id: 3, nombre: 'Cargador portátil', precio: 500, stock: 0, imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCuuAHDBLe1ho8eL3B7P7FIdQGRLNffl4y0A&s", descripcion: "Cargador portátil para dispositivos móviles" },
    { id: 4, nombre: 'Soporte para laptop', precio: 800, stock: 3, imagen: "https://www.steren.com.mx/media/catalog/product/cache/0236bbabe616ddcff749ccbc14f38bf2/image/23198c936/soporte-metalico-para-laptop.jpg", descripcion: "Soporte ajustable para laptop" }
  ];
  return (
    <div className='container'>
      {productos.map((producto) => (
        <div key= {producto.id} className='card'>
          <img src={producto.imagen} alt={producto.nombre} className='card-img' />
          <div className='card-body'>
            <h2 className='card-title'>{producto.nombre}</h2> 
            <p className= 'card-description'>{producto.descripcion}</p>
            <p className='card-price'>{producto.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })} MXN</p>
            <p className={`card-badge ${producto.stock > 0 ? 'En stock' : 'Sin stock'}`}>
              {producto.stock > 0 ? `En stock (${producto.stock})` : "Sin stock"}
            </p>
          </div>
        </div>
      ))}
    </div>
    // <div/>
    //   {
    //     maxWidth:"300px",
    //     border: "1px solid #ddd",
    //     borderRadius: "10px",
    //     overflow: "hidden",
    //     fontFamily: "Arial, sans-serif",
    //     margin: "20px",
    //   }}>
    //   <img src={productos.imagen} 
    //   alt={productos.nombre} 
    //   style={
    //     { 
    //       width: "100%",
    //       height: "200px",
    //       objectFit: "cover"
    //        }} />
    //   <div style={
    //     {
    //       padding: "15px"

    //     }}> 
    //   <h1>{productos.nombre}</h1>
    //   <p style={
    //     {
    //       fontSize: "24px",
    //       fontWeight: "bold",
    //       color: "#1F4E78"
    //     }
    //   }>{productos.precio.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })} MXN</p>
    //   <p style={
    //     {
    //       padding: "5px",
    //       borderRadius: "12px",
    //       fontSize: "14px",
    //       fontWeight: "bold",
    //       display: "inline-block",
    //       backgroundColor: productos.stock > 0 ?" #D4EDDA" : "#F8D7DA"
    //     }
    //   }>{productos.stock > 0 ? `En stock (${productos.stock})` : "Sin stock"}</p>
    //   </div>
    // </div>
  ); 
}

export default App;
