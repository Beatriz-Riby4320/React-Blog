//Configuração de rotas
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Post from './pages/Post';
import AutorPosts from './pages/AutorPost';
import Login from './pages/Login';
import MeusPosts from './pages/MeusPosts';
import NovoPost from './pages/NovoPost';
import EditarPost from './pages/EditarPost';

const PainelLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

function App() {
  return (
      <Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="post/:id" element={<Post />} />
    <Route path="autor/:id" element={<AutorPosts />} />
    <Route path="login" element={<Login />} />                     {/* RF007 */}
    <Route path="painel" element={<PainelLayout />}>              {/* RF011 */}
      <Route index element={<MeusPosts />} />                     {/* RF011 */}
      <Route path="novo" element={<NovoPost />} />                {/* RF008 */}
      <Route path="editar/:id" element={<EditarPost />} />        {/* RF009 */}
    </Route>
  </Route>
</Routes>

  );
}

export default App;
