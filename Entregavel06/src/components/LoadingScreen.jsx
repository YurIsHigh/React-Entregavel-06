export function LoadingState() {
  return (
    <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center gap-4 text-center">
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      <div>
        <p className="font-semibold text-slate-800">Consultando a PokeAPI...</p>
        <p className="text-xs text-slate-500">Aguarde enquanto buscamos os dados externos.</p>
      </div>
    </div>
  );
}