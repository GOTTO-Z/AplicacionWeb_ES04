import { useState, useEffect } from 'react';
import Header from './components/Header';
import ListaItems from './components/ListaItems';
import DetalleItem from './components/DetalleItem';
import Footer from './components/Footer';

function App() {
  const [itemSeleccionado, setItemSeleccionado] = useState(null)

  useEffect(() => {
    const guardado = localStorage.getItem('itemSeleccionado')
    if (guardado) {
      setItemSeleccionado(JSON.parse(guardado))
    }
  }, [])

  const seleccionarItem = (item) => {
    if (itemSeleccionado && itemSeleccionado.id === item.id) {
      setItemSeleccionado(null)
      localStorage.removeItem('itemSeleccionado')
    } else {
      setItemSeleccionado(item)
      localStorage.setItem('itemSeleccionado', JSON.stringify(item))
    }
  }

  return (
    <div>
      <Header />
      <ListaItems 
        onSelect={seleccionarItem} 
        itemSeleccionado={itemSeleccionado}
      />
      {itemSeleccionado && <DetalleItem item={itemSeleccionado} />}
      <Footer />
    </div>
  )
};

export default App;