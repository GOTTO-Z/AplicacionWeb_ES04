import ItemCard from './ItemCard';

const juegos = [
  {
    id: 1,
    nombre: 'Minecraft',
    imagen: '/images/minecraft.jpg',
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
    imagen: '/images/GTA.jpg',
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
    imagen: '/images/Red-dead-red.jpg',
    descripcion: 'Épica del oeste americano con Arthur Morgan',
    genero: 'Acción / Aventura',
    plataforma: 'PC, PS4, Xbox One',
    año: 2018,
    precio: '$59.990',
    desarrollador: 'Rockstar Games'
  },
  {
    id: 4,
    nombre: 'The Legend of Zelda: Twilithe Princess',
    imagen: '/images/Zelda.jpg',
    descripcion: 'Luego de que Link sea encantado con una maldicion, el explora un reino perdido junto a su nueva acompañante',
    genero: 'Acción / Aventura',
    plataforma: 'Nintendo Switch, Nintendo Switch2, Wii',
    año: 2012,
    precio: '$69.990',
    desarrollador: 'Nintendo EPD'
  },
  {
    id: 5,
    nombre: 'Cyberpunk2077.jpg',
    imagen: '/images/Cyberpunk2077.jpg',
    descripcion: 'RPG de mundo abierto en la futurista Night City',
    genero: 'RPG / Acción',
    plataforma: 'PC, PS5, Xbox Series X/S',
    año: 2020,
    precio: '$39.990',
    desarrollador: 'CD Projekt Red'
  },
  {
    id: 6,
    nombre: 'EA Sports FC 24',
    imagen: '/images/EA-Sports-FC-24.jpg',
    descripcion: 'El simulador de fútbol más realista con licencias oficiales',
    genero: 'Deportes',
    plataforma: 'PC, PS5, Xbox, Switch',
    año: 2023,
    precio: '$59.990',
    desarrollador: 'EA Vancouver'
  }
]

function ListaItems({ onSelect, itemSeleccionado }) {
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

export default ListaItems;