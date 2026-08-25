import { useState } from 'react'
import Card from '../components/Card.jsx'

function Home() {
  // useState: contador simples
  const [contador, setContador] = useState(0)

  return (
    <main className="main">
      <section className="hero">
        <h2>Página Inicial</h2>
        <p>Bem-vindo(a) ao projeto da Aula 04! Este site pratica componentização, useState, map/key e rotas.</p>

        <div className="contador-box">
          <p>Você clicou <strong>{contador}</strong> {contador === 1 ? 'vez' : 'vezes'}</p>
          <button onClick={() => setContador(contador + 1)}>Clique aqui</button>
          <button onClick={() => setContador(0)} className="btn-secundario">
            Zerar
          </button>
        </div>
      </section>

      <section className="cards">
        {/* Card recebendo props */}
        <Card
          titulo="Componentização"
          texto="Header, Footer e Card são componentes separados e reutilizáveis."
        />
        <Card
          titulo="useState"
          texto="O contador acima atualiza a tela automaticamente a cada clique."
        />
        <Card
          titulo="React Router"
          texto="Navegue pelo menu acima sem recarregar a página."
        />
      </section>
    </main>
  )
}

export default Home
