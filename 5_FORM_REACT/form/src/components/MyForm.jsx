import React from "react";
import "./MyForm.css";
import { useState } from "react";

const MyForm = (userName, userEmail) => {
  /// 3 - gerenciamento de dados
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);

  const [bio, setBio] = useState("");

  const [role, setRole] = useState();

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, bio, role);
    // validação
    // envio

    // 7 - limpar form
    setName("");
    setEmail("");
    setBio("");
    setBio("");
  };
  return (
    <div>
      {/* 1 - criação de formulário */}
      {/* 5 - envio de formulário */}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            name="name"
            placeholder="Digite seu nome"
            onChange={handleName}
            // 6- controlando o input classificado
            value={name}
          />
        </div>
        {/* 2 - label envolvendo o input */}
        <label>
          <span>Email:</span>
          <input
            type="text"
            name="email"
            placeholder="Digite seu email"
            // 4 - simplificando manipulação
            onChange={(e) => setEmail(e.target.value)}
            // 6- controlando o input classificado
            value={email}
          />
        </label>
        {/* 8 - textarea */}
        <label>
          <span>Bio:</span>
          <textarea
            name="bio"
            placeholder="Descrição do Usuário"
            onChange={(e) => setBio(e.target.value)}
            value={bio}
          ></textarea>
        </label>
        {/* 9 - select */}
        <label>
          <span>Função do Sistema</span>
          <select
            name="role"
            onChange={(e) => setRole(e.target.value)}
            value={role}
          >
            <option value="user">Usuário</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <input type="submit" value="Enviar" />
      </form>
    </div>
  );
};

export default MyForm;
