import { useState, useEffect } from 'react';
import { SearchForm } from './components/SearchForm';
import { LoadingState } from './components/LoadingState';
import { FeedbackState } from './components/FeedbackState';
import { PokemonCard } from './components/PokemonCard';

export function App() {
  const [termoBusca, setTermoBusca] = useState('pikachu');
  const [termoPesquisado, setTermoPesquisado] = useState('pikachu');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null); // null | 'not-found' | 'network'

  async function buscarPokemon(nomeOuId) {
    setLoading(true);
    setErro(null);
    setTermoPesquisado(nomeOuId);

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nomeOuId}`);

      if (!resposta.ok) {
        if (resposta.status === 404) {
          throw new Error('NOT_FOUND');
        }
        throw new Error('HTTP_ERROR');
      }

      const dados = await resposta.json();
      setPokemon(dados);
    } catch (err) {
      setPokemon(null);
      if (err.message === 'NOT_FOUND') {
        setErro('not-found');
      } else {
        setErro('network');
      }
    } finally {
      setLoading(false);
    }
  }

  // Parte 1: Chamada assíncrona inicial dentro do useEffect ao montar o componente
  useEffect(() => {
    buscarPokemon('pikachu');
  }, []);

  // Parte 3: Função do botão "Limpar" para resetar a busca
  function handleLimparBusca() {
    setTermoBusca('');
    setErro(null);
    setPokemon(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Pokédex Explorer (Consumo de API)
          </h1>
          <p className="text-sm text-slate-500">
            Requisições assíncronas com `fetch`, `async/await`, `useEffect` e tratamento de estados
          </p>
        </header>

        <SearchForm
          termoBusca={termoBusca}
          setTermoBusca={setTermoBusca}
          onBuscar={buscarPokemon}
          carregando={loading}
        />

        {loading && <LoadingState />}

        {!loading && erro && (
          <FeedbackState
            tipo={erro}
            termoPesquisado={termoPesquisado}
            onLimpar={handleLimparBusca}
          />
        )}

        {!loading && !erro && pokemon && <PokemonCard pokemon={pokemon} />}

        {!loading && !erro && !pokemon && (
          <div className="bg-white p-10 rounded-2xl border border-dashed border-slate-300 text-center text-sm text-slate-400">
            Busca limpa. Digite o nome ou número de um Pokémon acima para consultar.
          </div>
        )}
      </div>
    </div>
  );
}

export default App;