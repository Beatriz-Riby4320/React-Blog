import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../App.css'

interface PostData {
  userId: number;
  id: number;
  title: string;
  body: string;
}


interface Author {
  id: number;
  name: string;
  username?: string;
  email?: string;
}

interface CommentData {
  postId: number;
  id?: number;
  name: string;
  email: string;
  body: string;
}

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState<PostData | null>(null);
  const [author, setAuthor] = useState<Author | null>(null);
  const [comments, setComments] = useState<CommentData[]>([]);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [novoComentario, setNovoComentario] = useState('');

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
      })
      .then(res => res.json())
      .then(setAuthor);

    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${id}`)
      .then(res => res.json())
      .then(setComments);
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const comentario: CommentData = {
      postId: post!.id,
      name: nome,
      email,
      body: novoComentario
    };
    setComments(prev => [...prev, comentario]);
    setNome('');
    setEmail('');
    setNovoComentario('');
  };

  if (!post || !author) return <p>Carregando...</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p><strong>Autor: </strong><Link to={`/autor/${author.id}`}>{author.name}</Link></p>
      <p>{post.body}</p>

      <h3>Comentários</h3>
      <ul>
        {comments.map((c, i) => (
          <li key={i}>
            <strong>{c.name}</strong> ({c.email}): {c.body}
          </li>
        ))}
      </ul>

      <h4>Deixe um comentário</h4>
      <form onSubmit={handleSubmit} className=''>
        <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Seu nome" required />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Seu email" required />
        <textarea value={novoComentario} onChange={e => setNovoComentario(e.target.value)} placeholder="Comentário" required />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
//RF002, RF005, RF006 - Página de post