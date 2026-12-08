export function FeedbackState({ tipo, termoPesquisado, onLimpar }) {
  if (tipo === 'not-found') {
    return (
      <div className="bg-white p-8 rounded-2xl border border-amber-200 shadow-sm text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-2xl font-bold">
          ?
        </div>
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-xs font-mono font-semibold">
            Erro HTTP 404 • Não Encontrado
          </span>
          <h2 className="text-xl font-bold text-slate-900">
            Nenhum Pokémon encontrado para "{termoPesquisado}"
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Verifique se o nome ou número da Pokédex foi digitado corretamente e tente uma nova pesquisa.
          </p>
        </div>

        <button
          onClick={onLimpar}
          className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
        >
          Limpar Busca
        </button>
      </div>
    );
  }

  return (
    <div className="bg-red-50 p-6 rounded-2xl border border-red-200 text-center space-y-3">
      <h2 className="text-lg font-bold text-red-900">Falha na conexão com a API</h2>
      <p className="text-sm text-red-700">
        Não foi possível completar a requisição. Verifique sua conexão com a internet e tente novamente.
      </p>
      <button
        onClick={onLimpar}
        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors"
      >
        Resetar
      </button>
    </div>
  );
}