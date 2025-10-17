import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

function MeusPosts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then((data: unknown) => {
        const postsData = data as Post[];
        const meus = postsData.filter((p: Post) => p.userId === 1); // Simulação: userId fixo
        setPosts(meus);
      })
      .catch(err => {
        console.error('Failed to load posts', err);
      });
  }, []);

  return (
    <div>
      <h3>Meus Posts</h3>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link to={`/painel/editar/${post.id}`}>{post.title}</Link>
            <button onClick={() => handleExcluir(post.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );

  function handleExcluir(id: number) {
    setPosts(prev => prev.filter(p => p.id !== id));
    // Simulação: não envia DELETE real
  }
}
export default MeusPosts;

//RF011 - Lista de posts do autor