import './App.css'

// 2 - imagem em assets
import night from './assets/night.jpg'

// 3 - useState

import Data from './components/Data'


function App() {
  return (
    <>
      <h1>Avançando em React</h1>
      {/* 1 - imagem em public */}
      <img src="/img.jpg" alt="Alguma Imagem" />
      {/* 2 - imagem em assests */}
      <img src={night} alt="Outra Imagem" />
      {/* 3 - useState */}
      <Data />
    </>
  )
}

export default App
