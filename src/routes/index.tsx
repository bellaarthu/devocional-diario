import { createFileRoute } from '@tanstack/react-router'
import { useState, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: DevocionalDiario,
})

const devocionais = [
  {
    v: 'Salmos 23:1 - O Senhor é o meu pastor, nada me faltará.',
    r: 'Deus cuida de você em todos os momentos, mesmo quando você não percebe.',
    o: 'Senhor, obrigado por cuidar de mim todos os dias. Amém.',
  },
  {
    v: 'Provérbios 3:5 - Confia no Senhor de todo o teu coração.',
    r: 'Mesmo sem entender o caminho, Deus está guiando seus passos.',
    o: 'Pai, me ajuda a confiar em Ti acima de tudo. Amém.',
  },
  {
    v: 'Filipenses 4:13 - Tudo posso naquele que me fortalece.',
    r: 'A sua força vem de Deus, não de você.',
    o: 'Senhor, renova minhas forças hoje. Amém.',
  },
  {
    v: 'Isaías 41:10 - Não temas, porque eu sou contigo.',
    r: 'Você nunca está sozinho, Deus está ao seu lado.',
    o: 'Pai, tira todo medo do meu coração. Amém.',
  },
  {
    v: 'Salmos 37:5 - Entrega o teu caminho ao Senhor.',
    r: 'Quando você entrega, Deus trabalha por você.',
    o: 'Senhor, entrego minha vida em Tuas mãos. Amém.',
  },
  {
    v: 'Romanos 8:28 - Todas as coisas cooperam para o bem.',
    r: 'Mesmo nos dias difíceis, Deus está trabalhando.',
    o: 'Senhor, me ajuda a confiar nos Teus planos. Amém.',
  },
  {
    v: 'Josué 1:9 - Seja forte e corajoso.',
    r: 'A coragem vem da presença de Deus na sua vida.',
    o: 'Pai, me fortalece hoje. Amém.',
  },
]

function getRandomDevocional() {
  return devocionais[Math.floor(Math.random() * devocionais.length)]
}

function DevocionalDiario() {
  const [nome, setNome] = useState('')
  const [devocional, setDevocional] = useState(() => getRandomDevocional())

  const gerar = useCallback(() => {
    setDevocional(getRandomDevocional())
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{ background: 'linear-gradient(135deg, #6a11cb, #2575fc)' }}>
      <div
        className="w-full max-w-md rounded-2xl p-8 text-center text-white"
        style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
      >
        <h1 className="text-3xl font-bold mb-6">🙏 Devocional do Dia</h1>

        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
          className="w-4/5 px-4 py-2 rounded-xl border-none outline-none text-gray-800 text-base mb-4"
        />

        {nome && (
          <p className="text-lg mb-2">🙏 {nome}, essa palavra é pra você:</p>
        )}

        <p className="text-lg font-bold mt-4 mb-3">{devocional.v}</p>
        <p className="text-base mb-3">{devocional.r}</p>
        <p className="text-base italic">🙏 {devocional.o}</p>

        <button
          onClick={gerar}
          className="mt-6 px-6 py-3 rounded-xl text-white font-semibold text-base cursor-pointer border-none"
          style={{ background: '#00c853' }}
        >
          Gerar outro 🙏
        </button>
      </div>
    </div>
  )
}
