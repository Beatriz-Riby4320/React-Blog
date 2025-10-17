import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <nav>
        <Link to="/">Início</Link>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}
//Layout principal com navegação
