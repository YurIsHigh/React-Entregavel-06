export function SearchForm({ termoBusca, setTermoBusca, onBuscar, carregando }) {
  function handleSubmit(e) {
    e.preventDefault();
    if (!termoBusca.trim()) return;
    onBuscar(termoBusca.trim().toLowerCase());
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={termoBusca}
          onChange={(e) => setTermoBusca(e.target.value)}
          placeholder="Digite o nome ou número do Pokémon (ex: pikachu, 25, charizard)..."
          disabled={carregando}
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 disabled:bg-slate-100"
        />
        <button
          type="submit"
          disabled={carregando || !termoBusca.trim()}
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
        >
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>Testes rápidos:</span>
        {['pikachu', 'gengar', 'lucario'].map((sugestao) => (
          <button
            key={sugestao}
            type="button"
            onClick={() => {
              setTermoBusca(sugestao);
              onBuscar(sugestao);
            }}
            className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium capitalize transition-colors"
          >
            {sugestao}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            setTermoBusca('pokemon-inexistente');
            onBuscar('pokemon-inexistente');
          }}
          className="px-2.5 py-1 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-medium transition-colors"
        >
          Simular 404
        </button>
      </div>
    </form>
  );
}