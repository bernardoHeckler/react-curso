import { useState } from 'react'

const ListRender = () => {
    const [list] = useState(['Bernardo', 'Samuel', 'Gilmar']);

    const [users, setUsers] = useState([
        { id: 1, name: "Bernardo", age: 21 },
        { id: 2, name: "Samuel", age: 18 },
        { id: 3, name: "Gilmar", age: 20 },
        { id: 4, name: "Dyonathan", age: 19 },
        { id: 5, name: "Kauan", age: 19 },
        { id: 6, name: "Gustavo", age: 19 }
    ]);

    const deleteRandom = () => {
        const randomNumber = Math.floor(Math.random() * 7); // um gerador de numeros aleatórios limitando até 7, (por isso * 7)

        // utilizando o previous state para deletar um usuario aleatorio da lista pelo seu id
        // onde fica o previous state? aqui esta a resposta: setUsers((previous state))
        setUsers((prevUsers) => prevUsers.filter((user) => randomNumber !== user.id)
        )
    };

    return (
        <div>
            {/* 4 - render sem key */}
            <ul>
                {list.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
            {/* 5 - render com key FORMA CORRETA! */}
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} tem {user.age} anos
                    </li>
                ))}
            </ul>
            {/* 6 - previous state */}
            <button onClick={deleteRandom}>Deletar um Usuário Aleatório</button>
        </div>
    )
}
export default ListRender
