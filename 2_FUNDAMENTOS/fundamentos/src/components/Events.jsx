import React from "react"

const Events = () => {
    const handleClick = (e) => {
        console.log(e)
        console.log('Deu certo!')
    }
    // 8 - Função de Rederização
    const renderSomething = (x) => {
        if (x) {
            return <h1>Redenrizando isso!</h1>
        } else {
            return <h1>Aqui renderizou outra coisa!</h1>
        }
    }
    // return 10 > 2 &&& <p>Carregando...</p>
    return (
        <div>
            <button onClick={() => console.log('testes de cliques no botão')}>Clique Aqui</button>
            <div>
                {/*7 - Evento com função*/}
                <button onClick={handleClick}>Clique Aqui - com função</button>
            </div>
            <div>
                {/*7 - Função com render*/}
                {renderSomething(true)}
                {renderSomething(false)}
            </div>
        </div>
    )
}
export default Events