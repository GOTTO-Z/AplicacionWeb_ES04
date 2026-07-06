function ItemCard({ juego, onSelect, isSelected }) {
  return (
    <div className="col-md-4 mb-4">
      <div className={`card h-100 ${isSelected ? 'border-primary border-2' : ''}`}>
        <img 
          src={juego.imagen} 
          className="card-img-top" 
          alt={juego.nombre}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{juego.nombre}</h5>
          <p className="card-text">{juego.descripcion}</p>
        
          <button 
            className={`btn w-100 mt-auto ${isSelected ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => onSelect(juego)}
          >
            {isSelected ? 'Ocultar información' : 'Más información'}
          </button>
        </div>
      </div>
    </div>
  )
};

export default ItemCard;