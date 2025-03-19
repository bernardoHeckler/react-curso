import './App.css'

// 2 - imagem em assets
import night from './assets/night.jpg'

import ConditionalRender from './components/ConditionalRender'

// 3 - useState

import Data from './components/Data'

// 4 - rendereização de lista

import ListRender from './components/ListRender'

// 8 - props
import ShowUserName from './components/ShowUserName'

// 9 - desestruturando props
import CarDetails from './components/CarDetails'

// 11 - rederização de listas com componente
const cars = [
  { id: 1, brand: 'Ferrari', color: 'Amarelo', km: 0 },
  { id: 2, brand: 'BYD', color: 'branco', km: 19050 },
  { id: 3, brand: 'Renault', color: 'rosa', km: 6000 }
];

// 12 - fragments
import Fragment from './components/Fragment'

// 13 - children
import Container from './components/Container'

// 14 - função em prop
import ExecutionFunction from './components/ExecutionFunction'


// 15 - state lift
import { useState } from 'react'
import Message from './components/Message'
import ChangeMessage from './components/ChangeMessage'


function App() {

  // 14 - função em prop
  function showMessage(){
    console.log("Evento do Componente Pai")
  };


  // 15 - state lift
  const [message, setMessage] = useState('')
  const handleMessage = (msg) => (
    setMessage(msg)
  );

  return (
    <>
      <h1>Avançando em React</h1>
      {/* 1 - imagem em public */}
      <img src="/img.jpg" alt="Alguma Imagem" />
      {/* 2 - imagem em assests */}
      <img src={night} alt="Outra Imagem" />
      {/* 3 - useState */}
      <Data />
      {/* 4 - listRender */}
      <ListRender />
      {/* 7 - render condicional */}
      <ConditionalRender />
      {/* 8 - props */}
      <ShowUserName name="bernardo" />
      {/* 9 - desestruturando props */}
      <CarDetails brand='VW' km={999} color='Vermelho' />
      {/* 10 - reaproveitamento de componentes */} 
      <CarDetails brand='Fiat' km={12345} color='Prata' />
      <CarDetails brand='Chevrolet' km={18000} color='Preto' />
      {/* 11 - renderização de lista com componente */}
      {cars.map((car) => (
        <CarDetails
          key={car.id}
          brand={car.brand}
          color={car.color}
          km={car.km}
        />
      ))}
      {/* 12 - fragments */}
      <Fragment/>
      {/* 13 - children */}
      <Container>
        <div>
          <h2>Teste</h2>
          <p>Meu componente</p>
        </div>
      </Container>
      {/* 14 - função em prop */}
      <ExecutionFunction myFunction={showMessage} />
      <Message msg={message} />
      <ChangeMessage handleMessage={handleMessage}/>
    </>
  )
}

export default App
