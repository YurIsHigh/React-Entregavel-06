export function PokemonCard({ pokemon }) {
  const imagem =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default;

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white flex flex-col sm:flex-row items-center gap-6">
        <div className="w-36 h-36 bg-white/15 backdrop-blur rounded-2xl p-3 flex items-center justify-center shrink-0">
          <img
            src={imagem}
            alt={pokemon.name}
            className="w-full h-full object-contain drop-shadow-md"
          />
        </div>

        <div className="text-center sm:text-left space-y-2">
          <span className="text-xs font-mono bg-white/20 px-2.5 py-1 rounded-full">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          <h2 className="text-3xl font-extrabold capitalize">{pokemon.name}</h2>

          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-bold uppercase tracking-wide"
              >
                {type.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Altura</p>
            <p className="text-lg font-bold text-slate-900">{(pokemon.height / 10).toFixed(1)} m</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Peso</p>
            <p className="text-lg font-bold text-slate-900">{(pokemon.weight / 10).toFixed(1)} kg</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-1">
            <p className="text-xs text-slate-500">Experiência Base</p>
            <p className="text-lg font-bold text-slate-900">{pokemon.base_experience} XP</p>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
            Atributos Base
          </h3>
          {pokemon.stats.map(({ stat, base_stat }) => (
            <div key={stat.name} className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-slate-600">
                <span className="capitalize">{stat.name.replace('-', ' ')}</span>
                <span className="font-bold text-slate-900">{base_stat}</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (base_stat / 150) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}