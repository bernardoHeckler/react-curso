import './App.css'

// 2 - css de componente
import MyComponent from './components/MyComponent'
import Title from './components/Title';

function App() {
  // 4 - css inline style dinâmico
  const n = 15;

  // 5 - classes dinamicas
  const redTitle = true

  return (
    <>
      {/* 1 - css global */}
      <h1>CSS no React</h1>

      {/* 2 - css de componente */}
      <MyComponent />
      <p>Css vazou aqui</p>

      {/* 3 - inline style */}
      <p style={{ color: 'blue', padding: '25px', borderTop: '1px dotted blue' }}>Este elemento tem estilos inline</p>

      {/* 4 - inline style dinâmico */}
      <h2 style={n > 10 ? { color: 'purple' } : { color: 'magenta' }}>
        CSS dinâmico 1
      </h2>
      <h2 style={n > 20 ? { color: 'purple' } : { color: 'magenta' }}>
        CSS dinâmico 2
      </h2>

      {/* 5 - classes dinamicas */}
      <h2 className={redTitle ? 'red-title' : 'title'}>
        Este título vai ter uma classe
      </h2>

      {/* 6 - css modules */}
      <Title/>
    </>
  )
}

export default App
