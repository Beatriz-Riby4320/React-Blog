import React, { useState } from 'react';

function NovoPost() {
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novo = {
      title: titulo,
      body: conteudo,
      userId: 1
    };
    console.log('Novo post:', novo);
    // Simulação: não envia POST real
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Título" required />
      <textarea value={conteudo} onChange={e => setConteudo(e.target.value)} placeholder="Conteúdo" required />
      <button type="submit">Criar</button>
    </form>
  );
}
export default NovoPost;
//RF008 - Criar novo post