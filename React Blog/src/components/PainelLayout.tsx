import { Outlet, Link } from 'react-router-dom';

export default function PainelLayout() {
  return (
    <div>
      <h2>Painel do Autor</h2>
      <nav>
        <Link to="/painel">Meus Posts</Link> | <Link to="/painel/novo">Novo Post</Link>
      </nav>
      <Outlet />
    </div>
  );
}
//Painel do autor com navegação interna