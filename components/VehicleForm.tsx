"use client";
import { useEffect, useMemo, useState } from "react";

type City = { cidade: string };
type Catalogo = {
  marca: string;
  modelos: { nome: string; anos: { ano: string | number; baterias: string[] }[] }[];
}[];
type Bateria = { codigo: string; nome: string; especificacoes?: Record<string, string|number>; garantia_meses?: number; preco?: number; };
type Logos = Record<string, string>;

export default function VehicleForm() {
  const [cidades, setCidades] = useState<City[]>([]);
  const [catalogo, setCatalogo] = useState<Catalogo>([]);
  const [baterias, setBaterias] = useState<Record<string, Bateria>>({});
  const [logos, setLogos] = useState<Logos>({});

  const [marca, setMarca] = useState<string>(""); 
  const [modelo, setModelo] = useState<string>(""); 
  const [ano, setAno] = useState<string>(""); 
  const [cidade, setCidade] = useState<string>(""); 

  useEffect(() => {
    fetch("/data/cidades.json").then(r=>r.json()).then(setCidades);
    fetch("/data/catalogo.json").then(r=>r.json()).then(setCatalogo);
    fetch("/data/baterias.json").then(r=>r.json()).then(setBaterias);
    fetch("/data/car-logos.json").then(r=>r.json()).then(setLogos);
  }, []);

  const modelos = useMemo(() => catalogo.find(m => m.marca === marca)?.modelos ?? [], [catalogo, marca]);
  const anos = useMemo(() => modelos.find(x => x.nome === modelo)?.anos ?? [], [modelos, modelo]);
  const bateriasDoAno = useMemo(() => {
    const a = anos.find(x => String(x.ano) === String(ano));
    if (!a) return [];
    return a.baterias.map(c => baterias[c]).filter(Boolean);
  }, [anos, ano, baterias]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm mb-1 text-brand-300">Cidade</label>
          <input list="lista-cidades" className="w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20" placeholder="Selecione sua cidade" value={cidade} onChange={e=>setCidade(e.target.value)} />
          <datalist id="lista-cidades">
            {cidades.map((c,i)=>(<option key={i} value={c.cidade}/>))}
          </datalist>
        </div>
        <div>
          <label className="block text-sm mb-1 text-brand-300">Marca</label>
          <select className="w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2" value={marca} onChange={e=>{setMarca(e.target.value); setModelo(""); setAno("");}}>
            <option value="">Selecione</option>
            {catalogo.map((m,i)=>(<option key={i} value={m.marca}>{m.marca}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1 text-brand-300">Modelo</label>
          <select className="w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2" value={modelo} onChange={e=>{setModelo(e.target.value); setAno("");}} disabled={!marca}>
            <option value="">Selecione</option>
            {modelos.map((m,i)=>(<option key={i} value={m.nome}>{m.nome}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-sm mb-1 text-brand-300">Ano</label>
          <select className="w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2" value={ano} onChange={e=>setAno(e.target.value)} disabled={!modelo}>
            <option value="">Selecione</option>
            {anos.map((a,i)=>(<option key={i} value={String(a.ano)}>{a.ano}</option>))}
          </select>
        </div>
      </div>

      {marca && (
        <section>
          <div className="flex items-center gap-3 mb-4">
            {logos[marca] && <img src={logos[marca]} alt={`Logo ${marca}`} className="h-8 w-auto rounded bg-white p-1" />}
            <h2 className="text-2xl font-semibold">Resultados para {marca}{modelo?` • ${modelo}`:""}{ano?` • ${ano}`:""}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {bateriasDoAno.map((b) => (
              <article key={b.codigo} className="card">
                <header className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{b.nome ?? b.codigo}</h3>
                  <span className="text-brand-300">Garantia: {b.garantia_meses ?? 12} meses</span>
                </header>
                {b.especificacoes && (
                  <ul className="mt-3 text-sm text-brand-200 grid grid-cols-2 gap-2">
                    {Object.entries(b.especificacoes).map(([k,v]) => (
                      <li key={k} className="flex justify-between gap-2"><span className="text-brand-400">{k}</span><span className="font-medium">{String(v)}</span></li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-semibold">{b.preco ? `R$ ${b.preco.toFixed(2)}` : "Preço na entrega"}</span>
                  <a href="/contato" className="btn">Agendar instalação</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
