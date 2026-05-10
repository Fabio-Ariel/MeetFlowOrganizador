'use client';

import { useState, useEffect } from 'react';
import { EventoCard } from './EventoCard';
import Link from 'next/link';

interface Evento {
  id: string;
  nome: string;
  descricao: string;
  dataInicio: Date;
  banner: string | null;
  area: string;
  formato: string;
}

interface EventosSectionProps {
  eventosIniciais: Evento[];
  totalInicial: number;
}

export function EventosSection({ eventosIniciais, totalInicial }: EventosSectionProps) {
  const [eventos, setEventos] = useState<Evento[]>(eventosIniciais);
  const [total, setTotal] = useState(totalInicial);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(9);
  
  // Filtros
  const [categoria, setCategoria] = useState('');
  const [formato, setFormato] = useState('');
  const [periodo, setPeriodo] = useState('');
  const [busca, setBusca] = useState('');

  const hasMore = offset < total;

  const aplicarFiltros = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoria) params.set('categoria', categoria);
      if (formato) params.set('formato', formato);
      if (busca) params.set('busca', busca);
      params.set('offset', '0');
      params.set('limit', '9');

      const response = await fetch(`/api/eventos?${params.toString()}`);
      const data = await response.json();
      
      setEventos(data.eventos);
      setTotal(data.total);
      setOffset(9);
    } catch (error) {
      console.error('Erro ao filtrar eventos:', error);
    }
    setLoading(false);
  };

  const carregarMais = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoria) params.set('categoria', categoria);
      if (formato) params.set('formato', formato);
      if (busca) params.set('busca', busca);
      params.set('offset', offset.toString());
      params.set('limit', '9');

      const response = await fetch(`/api/eventos?${params.toString()}`);
      const data = await response.json();
      
      setEventos(prev => [...prev, ...data.eventos]);
      setOffset(prev => prev + 9);
    } catch (error) {
      console.error('Erro ao carregar mais eventos:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    aplicarFiltros();
  }, [categoria, formato]);

  const handleBusca = (e: React.FormEvent) => {
    e.preventDefault();
    aplicarFiltros();
  };

  return (
    <div id="eventos" className="max-w-[1086px] mx-auto py-16 px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-['DM_Sans'] text-[40px] font-extrabold text-[#242565]">
          Próximos eventos
        </h2>
        <div className="flex gap-4">
          <select 
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
            className="px-6 py-3 bg-[#f2f4ff] rounded-full font-['DM_Sans'] text-[14px] text-[#1c265e] font-medium cursor-pointer"
          >
            <option value="">Período</option>
            <option value="semana">Esta semana</option>
            <option value="mes">Este mês</option>
            <option value="ano">Este ano</option>
          </select>
          <select 
            value={formato}
            onChange={(e) => setFormato(e.target.value)}
            className="px-6 py-3 bg-[#f2f4ff] rounded-full font-['DM_Sans'] text-[14px] text-[#1c265e] font-medium cursor-pointer"
          >
            <option value="">Formato</option>
            <option value="Presencial">Presencial</option>
            <option value="Online">Online</option>
            <option value="Híbrido">Híbrido</option>
          </select>
          <select 
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="px-6 py-3 bg-[#f2f4ff] rounded-full font-['DM_Sans'] text-[14px] text-[#1c265e] font-medium cursor-pointer"
          >
            <option value="">Categoria</option>
            <option value="Tecnologia">Tecnologia</option>
            <option value="Saúde">Saúde</option>
            <option value="Negócios">Negócios</option>
            <option value="Educação">Educação</option>
            <option value="Cultura">Cultura</option>
            <option value="Esportes">Esportes</option>
          </select>
        </div>
      </div>

      {/* Barra de busca */}
      <form onSubmit={handleBusca} className="mb-8">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar eventos por nome ou descrição..."
              className="w-full px-6 py-3 bg-[#f2f4ff] rounded-full font-['DM_Sans'] text-[14px] text-[#1c265e] placeholder:text-[#666] focus:outline-none focus:ring-2 focus:ring-[#3d37f1]"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#3d37f1] hover:bg-[#3d37f1]/10 rounded-full transition"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>
          {(categoria || formato || busca) && (
            <button
              type="button"
              onClick={() => {
                setCategoria('');
                setFormato('');
                setBusca('');
                setPeriodo('');
              }}
              className="px-6 py-3 text-[#666] hover:text-[#333] font-['DM_Sans'] text-[14px] transition"
            >
              Limpar filtros
            </button>
          )}
        </div>
      </form>

      {loading && eventos.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 border-4 border-[#3d37f1] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-['DM_Sans'] text-[16px] text-[#666]">Carregando eventos...</p>
        </div>
      ) : eventos.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventos.map((evento) => (
              <EventoCard
                key={evento.id}
                id={evento.id}
                nome={evento.nome}
                descricao={evento.descricao}
                dataInicio={evento.dataInicio}
                banner={evento.banner ?? undefined}
              />
            ))}
          </div>

          {hasMore && (
            <div className="text-center mt-12">
              <button 
                onClick={carregarMais}
                disabled={loading}
                className="px-8 py-4 border-2 border-[#3d37f1] text-[#3d37f1] rounded-full font-['DM_Sans'] text-[18px] font-bold hover:bg-[#3d37f1] hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Carregando...' : 'Carregar mais'}
              </button>
            </div>
          )}

          <p className="text-center mt-4 font-['DM_Sans'] text-[14px] text-[#666]">
            Mostrando {eventos.length} de {total} eventos
          </p>
        </>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-[#f5f5ff] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3d37f1" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <p className="font-['DM_Sans'] text-[18px] text-[#6a6a6a] mb-6">
            {categoria || formato || busca 
              ? 'Nenhum evento encontrado com os filtros aplicados'
              : 'Nenhum evento disponível no momento'}
          </p>
          <Link
            href="/organizador"
            className="inline-block px-8 py-4 bg-[#3d37f1] text-white rounded-full font-['DM_Sans'] text-[16px] font-bold hover:bg-[#2d27e1] transition"
          >
            Criar primeiro evento
          </Link>
        </div>
      )}
    </div>
  );
}
