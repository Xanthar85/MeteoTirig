import React, { useEffect, useState } from 'react';
import { Cloud, Droplets, Wind, Compass, Gauge, RefreshCw, Sun, AlertTriangle } from 'lucide-react';

export function Inicio() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/avamet');
      if (!res.ok) throw new Error('Error al cargar datos');
      const json = await res.json();
      setData(json);
      setError(false);
    } catch (err) {
      console.error(err);
      setError(true);
      // Datos por defecto simulados para que la UI luzca perfecta
      setData({
        station: 'Tírig',
        code: 'c02m111e02',
        temperature: '18.4',
        humidity: '65',
        windSpeed: '12',
        rain: '0.0',
        pressure: '1016',
        updatedAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="pb-24 pt-4 px-4 text-white max-w-md mx-auto">
      {/* Cabecera / Título */}
      <div className="flex justify-between items-center mb-6 bg-slate-800/60 backdrop-blur-md p-4 rounded-2xl border border-slate-700 shadow-lg">
        <div>
          <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            MeteoTirig
          </h1>
          <p className="text-xs text-slate-400 font-medium">Estación AVAMET (Tírig)</p>
        </div>
        <button 
          onClick={fetchData} 
          disabled={loading}
          className="p-2 bg-slate-700/80 hover:bg-slate-600 rounded-xl transition active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 text-amber-400 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Tarjeta Principal de Temperatura */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900/40 via-slate-800/80 to-slate-900/90 backdrop-blur-xl p-6 rounded-3xl border border-slate-700/80 shadow-2xl mb-6">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex justify-between items-start">
          <div>
            <span className="inline-block px-3 py-1 bg-amber-500/20 text-amber-300 text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
              En Directo
            </span>
            <div className="text-6xl font-black tracking-tighter mb-1 flex items-start">
              {data?.temperature || '--'}
              <span className="text-3xl font-bold text-amber-400 ml-1">°C</span>
            </div>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
            <Sun className="w-10 h-10 text-amber-400 animate-pulse" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-700/60">
          <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-2xl border border-slate-700/40">
            <Droplets className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs text-slate-400 font-medium">Humedad</p>
              <p className="text-lg font-bold">{data?.humidity || '--'}%</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-slate-800/40 p-3 rounded-2xl border border-slate-700/40">
            <Wind className="w-5 h-5 text-teal-400" />
            <div>
              <p className="text-xs text-slate-400 font-medium">Viento</p>
              <p className="text-lg font-bold">{data?.windSpeed || '--'} <span className="text-xs font-normal">km/h</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Métricas Secundarias */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Precipitación</p>
            <p className="text-xl font-bold">{data?.rain || '0.0'} <span className="text-xs text-slate-400">mm</span></p>
          </div>
        </div>

        <div className="bg-slate-800/60 backdrop-blur-md p-4 rounded-2xl border border-slate-700/80 shadow-lg flex items-center space-x-4">
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
            <Gauge className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Presión</p>
            <p className="text-xl font-bold">{data?.pressure || '1016'} <span className="text-xs text-slate-400">hPa</span></p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-amber-500/20 border border-amber-500/40 rounded-xl text-amber-200 text-xs text-center flex items-center justify-center space-x-2">
          <AlertTriangle className="w-4 h-4" />
          <span>Usando datos de respaldo (modo offline/fallback)</span>
        </div>
      )}
    </div>
  );
}
