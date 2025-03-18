// 1 - criando TemplateExpression
const TemplateExpression = () => {
    const name = "Bernardo";
    const data = {
        age: 2025 - 2004,
        job: "Programador"
    }
    return (
        <div>
            <p>A soma e {2 + 2}</p>
            <h3>Bem Vindo {name}!</h3>
            <p>
                Sua idade e de {data.age} anos e você é um {data.job}.
            </p>
        </div>
    )
}
export default TemplateExpression