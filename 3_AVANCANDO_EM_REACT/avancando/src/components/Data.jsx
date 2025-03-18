import React, { useState } from 'react'


import './DataModule.css';


const Data = () => {
    let someData = 10
    const [anotherNumber, setAnotherNumber] = useState(15);

    const [resultado, setResultado] = useState('X'); // resultado padrão!
    const name = "Bernardo"

    const acertou = () => {
        if (resultado === 'X') {
            return null
        }
        if (resultado === 25) {
            return <p className='acertou'>{name} Acertou!</p>
        }
        else {
            return <p className='errou'>{name} Errou!</p>
        }
    }

    return (
        <div>
            <div className='questao' style={{ border: "1px solid black", margin: '0 400px', padding: '50px', background: 'gray', borderRadius: '32px' }}>
                <h4>Questão:</h4>
                <p className='pergunta'>{name} está confuso e lhe deu 3 opções de respostas, por acaso você sabe qual o resultado correto?</p>
                <p className='pergunta'>5² = {resultado}</p>
                <h5>Qual o valor correto?</h5>
                <div className='opcoes'>
                    <button onClick={() => setResultado('75 (não faz sentido)')}>A) 75</button>
                    <button onClick={() => setResultado(25)}>B) 25</button>
                    <button onClick={() => setResultado('45 ( tbm, não faz sentido)')}>C) 45</button>
                </div>
                {acertou()}
            </div>


            <p>Valor: {someData}</p>
            <button onClick={() => (someData = 15)}>Mudar variável</button>
            {/* 
        NESTE EXEMPLO:
        quando o site é carregado ele esta mostrando o valor primario da variavel someData = 10 e seu State primario é anotherNumber = 10
        então, apartir do momento que o usuario clicar no botao 'Mudar State' o valor da variavel passara a ser outro pois o useState anotherNumber agora é setAnotherNumber
        os parenteses () podem colocar o valor que qualquer um quiser, nesse caso anotherNumber é valido como 15, e setAnotherNumber é valido como 20.

         */}
            <div>
                <p>valor: {anotherNumber}</p>
                <button onClick={() => setAnotherNumber(20)}>Mudar State</button>
            </div>
        </div>
    )
}

export default Data
