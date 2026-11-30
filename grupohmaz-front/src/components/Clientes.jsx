import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient'; 
import { Users, Building2 } from 'lucide-react';

export function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarClientes() {
      try {
        setLoading(true);
    
        const { data, error } = await supabase
          .from('clientes')
          .select('*');

        if (error) throw error;
        setClientes(data || []);
      } catch (err) {
        console.error('Erro ao carregar clientes:', err.message);
        setErro('Não foi possível carregar os dados.');
      } finally {
        setLoading(false);
      }
    }

    carregarClientes();
  }, []);

  if (loading) {
    return (
      <div className="p-4 sm:p-6 w-full h-full flex flex-col gap-4 animate-slide-up">
        <div className="h-20 bg-zinc-200 dark:bg-zinc-800 rounded-xl animate-skeleton"></div>
        <div className="h-16 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-skeleton"></div>
        <div className="h-16 bg-zinc-200 dark:bg-zinc-800 rounded-lg animate-skeleton"></div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="p-6 text-center text-red-600 dark:text-red-400 text-sm font-medium">
        {erro}
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full h-full p-4 sm:p-6 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="p-2.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-500 rounded-lg">
          <Users size={22} />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Gestão de Clientes - Grupo Hmaz</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-0.5">Diretório de clientes sincronizado com Supabase</p>
        </div>
      </div>

      {clientes.length === 0 ? (
        <div className="bg-white dark:bg-[#121214] p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 text-center shadow-sm">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Ainda não existem clientes registados na base de dados.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {clientes.map((cliente) => (
            <div 
              key={cliente.id} 
              className="flex items-start gap-3 p-4 bg-white dark:bg-[#121214] rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-500 dark:text-zinc-400 shrink-0">
                <Building2 size={18} />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <strong className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">{cliente.nome}</strong>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Documento: <span className="text-zinc-700 dark:text-zinc-300 font-medium">{cliente.documento || 'N/D'}</span>
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Email: <span className="text-zinc-700 dark:text-zinc-300 font-medium">{cliente.email || 'N/D'}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}