import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="main">
      <h2>404 - Página não encontrada</h2>
      <p>A rota que você tentou acessar não existe.</p>
      <Link to="/">Voltar para o início</Link>
    </main>
  )
}

export default NotFound
