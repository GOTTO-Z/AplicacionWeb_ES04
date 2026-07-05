import ItemCard from './ItemCard';

const juegos = [
  {
    id: 1,
    nombre: 'Minecraft',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/5/51/Minecraft_cover.png',
    descripcion: 'Juego de construcción y supervivencia en mundo abierto',
    genero: 'Sandbox / Supervivencia',
    plataforma: 'PC, PS5, Xbox, Switch, Móvil',
    año: 2011,
    precio: '$26.990',
    desarrollador: 'Mojang Studios'
  },
  {
    id: 2,
    nombre: 'Grand Theft Auto VI',
    imagen: 'https://image.api.playstation.com/vulcan/ap/rnd/202312/0117/3a7e8b3e8e8e8e8e8e8e8e8e8e8e8e8e.png',
    descripcion: 'Aventura de mundo abierto en Vice City',
    genero: 'Acción / Mundo Abierto',
    plataforma: 'PS5, Xbox Series X/S',
    año: 2025,
    precio: '$89.990',
    desarrollador: 'Rockstar Games'
  },
  {
    id: 3,
    nombre: 'Red Dead Redemption 2',
    imagen: 'https://upload.wikimedia.org/wikipedia/en/8/8b/Grand_Theft_Auto_VI_artwork.jpg',
    descripcion: 'Épica del oeste americano con Arthur Morgan',
    genero: 'Acción / Aventura',
    plataforma: 'PC, PS4, Xbox One',
    año: 2018,
    precio: '$59.990',
    desarrollador: 'Rockstar Games'
  }
]

function ListaItems({ onSelect, itemSeleccionado}) {
  return (
    <section className="container my-4">
      <h2 className="text-center mb-4">Juegos Destacados</h2>
      <div className="row">
        {juegos.map(juego => (
          <ItemCard 
            key={juego.id} 
            juego={juego} 
            onSelect={onSelect}
            isSelected={itemSeleccionado?.id === juego.id} // Para indicar si esta seleccionado ya el juego
          />
        ))}
      </div>
    </section>
  )
}

export default ListaItems