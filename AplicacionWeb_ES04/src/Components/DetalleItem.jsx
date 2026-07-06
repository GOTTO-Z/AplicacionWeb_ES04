function DetalleItem({ item }) {
  return (
    <section className="container my-4">
      <h2 className="text-center mb-4">Detalle del Juego</h2>
      <div className="card">
        <div className="row g-0">
          <div className="col-md-4">
            <img 
              src={item.imagen} 
              className="img-fluid rounded-start" 
              alt={item.nombre}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h2>{item.nombre}</h2>
              <p><strong>Descripción:</strong> {item.descripcion}</p>
              <p><strong>Género:</strong> {item.genero}</p>
              <p><strong>Plataforma:</strong> {item.plataforma}</p>
              <p><strong>Año de lanzamiento:</strong> {item.año}</p>
              <p><strong>Desarrollador:</strong> {item.desarrollador}</p>
              <h3 className="text-primary">Precio: {item.precio}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DetalleItem;