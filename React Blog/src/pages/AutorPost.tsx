import { useParams, Link,   } from 'react-router-dom';
import { useEffect, useState } from 'react';

type Author = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  // add other fields as needed
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default function AutorPosts() {
  const { id } = useParams<{ id: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [autor, setAutor] = useState<Author | null>(null);
  

  useEffect(() => {
    if (!id) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then((data: Author) => setAutor(data));

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
      .then(res => res.json())
      .then((data: Post[]) => setPosts(data));
  }, [id]);

  if (!autor) return <p>Carregando autor...</p>;

  return (
    <div>
      <h2>Posts de <Link to={`/autor/${autor.id}`}>{autor.name}</Link></h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
//RF004 - Lista de posts por autor