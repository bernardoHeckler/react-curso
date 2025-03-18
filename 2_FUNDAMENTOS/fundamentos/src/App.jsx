import './App.css'
// 2 - importando componente
import FirstComponent from './components/FirstComponent'
// 2 - importando TemplateExpression
import TemplateExpression from './components/TemplateExpression'
// 2 - hierarquia com MyComponent
import MyComponent from './components/MyComponent'
// 2 - Eventos com Events (cliques)
import Events from './components/Events'

function App() {
  // 3 - comentários
  return (
    <>
      {/* 3 - comentários JSX */}
      <h1>Fundamentos do React</h1>
      <FirstComponent />
      <TemplateExpression/>
      <MyComponent/>
      <Events/>
    </>
  )
}

export default App
