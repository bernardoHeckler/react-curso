import React from 'react'

const ConditionalRender = () => {
    const x = true;

    const name = "Bernardo"

  return (
    <div>
        {/* 7 - render condicional */}
        <h3>Isso será exibido?</h3>
        {x && <p>Se x for true sim!</p>} {/* Se X for igual a true exibe o texto da tag p */}
        {/* 8 - else */}
        <h3>Tem um nome a ser exibido?</h3>
        {name === "joão" ? (
            <div>
                <p>Sim, e o nome é João!</p>
            </div>
        ) : (
            <div>
                <p>Não, pois não foi Encontrado!</p>
            </div>
        ) }
    </div>
  )
}

export default ConditionalRender
