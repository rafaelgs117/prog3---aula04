import { useState } from 'react'

// Array inicial de objetos (tarefas)
const tarefasIniciais = [
  { id: 1, texto: 'Estudar React Router' },
  { id: 2, texto: 'Praticar useState' },
  { id: 3, texto: 'Componentizar a aplicação' },
]

function Lista() {
  const [tarefas, setTarefas] = useState(tarefasIniciais)
  const [novaTarefa, setNovaTarefa] = useState('')

  function adicionarTarefa() {
    if (novaTarefa.trim() === '') return

    const nova = {
      id: Date.now(), // garante uma key única
      texto: novaTarefa,
    }

    setTarefas([...tarefas, nova])
    setNovaTarefa('')
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <main className="main">
      <h2>Lista de Tarefas</h2>

      <div className="form-lista">
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma nova tarefa"
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {tarefas.length === 0 ? (
        <p>Nenhuma tarefa na lista.</p>
      ) : (
        <ul className="lista-tarefas">
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              <span>{tarefa.texto}</span>
              <button
                className="btn-remover"
                onClick={() => removerTarefa(tarefa.id)}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default Lista
