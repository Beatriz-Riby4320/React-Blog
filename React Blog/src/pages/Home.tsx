import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
  username?: string;
  email?: string;
  // other user fields if needed
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json()),
      fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
    ]).then(([postsData, usersData]) => {
      setPosts(postsData);
      setUsers(usersData);
    });
  }, []);

  const getAuthorName = (userId: number) => {
    const user = users.find(u => u.id === userId);
    return user?.name || 'Autor desconhecido';
  };

  return (
    <div>
      <h1>Posts Recentes</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}>{post.title}</Link> —{' '}
            <Link to={`/autor/${post.userId}`}>{getAuthorName(post.userId)}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
//RF001 - Página inicial