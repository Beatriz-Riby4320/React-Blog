import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function EditarPost() {
  const { id } = useParams<{ id: string }>();
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitulo(data.title);
        setConteudo(data.body);
      });
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const atualizado = {
      id,
      title: titulo,
      body: conteudo
    };
    console.log('Post atualizado:', atualizado);
    // Simulação: não envia PUT real
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={titulo} onChange={e => setTitulo(e.target.value)} required />
      <textarea value={conteudo} onChange={e => setConteudo(e.target.value)} required />
      <button type="submit">Salvar</button>
    </form>
  );
}
export default EditarPost;
//RF009 - Editar post