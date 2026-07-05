function ItemCard({ juego, onSelect }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100">
        <img 
          src={juego.imagen} 
          className="card-img-top" 
          alt={juego.nombre}
        />
        <div className="card-body">
          <h5 className="card-title">{juego.nombre}</h5>
          <p className="card-text">{juego.descripcion}</p>
        
          <button 
            className="btn btn-primary w-100"
            onClick={() => onSelect(juego)}
          >
            Más información
          </button>
        </div>
      </div>
    </div>
  )
};

export default ItemCard;