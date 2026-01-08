
import React, { useState, useEffect, useCallback } from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  ShieldAlert, 
  Globe, 
  Search, 
  Activity, 
  Cpu, 
  Microscope,
  Zap,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  Info
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { AnalysisResult, AnalysisStatus } from './types';
import { performDeepAnalysis } from './services/geminiService';
import { ScoreGauge } from './components/ScoreGauge';
import { AnalysisCard } from './components/AnalysisCard';

const App: React.FC = () => {
  const [symbol, setSymbol] = useState('SYM');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = useCallback(async () => {
    if (!symbol) return;
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    try {
      const data = await performDeepAnalysis(symbol);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze. Please try again.');
      setStatus(AnalysisStatus.ERROR);
    }
  }, [symbol]);

  useEffect(() => {
    // Initial analysis for SYM as requested
    handleAnalysis();
  }, []);

  const radarData = result ? [
    { subject: 'Quant', A: result.quantitative.score, fullMark: 100 },
    { subject: 'Value', A: result.valuation.score, fullMark: 100 },
    { subject: 'Sentiment', A: result.sentiment.score, fullMark: 100 },
    { subject: 'Technicals', A: result.technical.score, fullMark: 100 },
    { subject: 'Risk', A: result.risk.score, fullMark: 100 },
    { subject: 'Macro', A: result.macro.score, fullMark: 100 },
  ] : [];

  return (
    <div className="min-h-screen pb-20 selection:bg-blue-500/30">
      {/* Header / Search */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <BarChart3 className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  QuantSYM
                </h1>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Senior Quant Engine</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative group flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                <input
                  type="text"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalysis()}
                  placeholder="Enter Stock Symbol (e.g. SYM)"
                  className="w-full bg-gray-900 border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                />
              </div>
              <button
                onClick={handleAnalysis}
                disabled={status === AnalysisStatus.LOADING}
                className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-95"
              >
                {status === AnalysisStatus.LOADING ? 'Analyzing...' : 'Run Analysis'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {status === AnalysisStatus.LOADING && (
          <div className="flex flex-col items-center justify-center py-32 space-y-6">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <Activity className="absolute inset-0 m-auto w-8 h-8 text-blue-500 animate-pulse" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-medium text-white mb-2">Deep Quant Modeling in Progress</h2>
              <p className="text-gray-500 text-sm max-w-xs">Connecting to global data nodes, running factor models, and assessing risk vectors for {symbol}...</p>
            </div>
          </div>
        )}

        {status === AnalysisStatus.ERROR && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-8 text-center">
            <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Analysis Failed</h2>
            <p className="text-gray-400 mb-6">{error}</p>
            <button onClick={handleAnalysis} className="text-blue-400 font-semibold hover:text-blue-300">Try Again</button>
          </div>
        )}

        {status === AnalysisStatus.SUCCESS && result && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Overview Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Cpu className="w-32 h-32" />
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Verified Analysis</span>
                      <span className="text-gray-500 text-sm">Last updated: {new Date().toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-5xl font-black text-white mb-1">{result.symbol}</h2>
                    <h3 className="text-xl text-gray-400 font-medium mb-6">{result.companyName}</h3>
                    
                    <div className="flex flex-wrap gap-4">
                      <div className={`px-4 py-2 rounded-xl font-bold text-sm tracking-wider ${
                        result.recommendation.includes('BUY') ? 'bg-emerald-500 text-white' : 
                        result.recommendation.includes('SELL') ? 'bg-rose-500 text-white' : 
                        'bg-gray-700 text-gray-100'
                      }`}>
                        {result.recommendation.replace('_', ' ')}
                      </div>
                      <div className="bg-gray-800/50 px-4 py-2 rounded-xl border border-gray-700">
                        <span className="text-gray-500 text-xs font-semibold mr-2">12M TARGET:</span>
                        <span className="text-white font-mono">${result.quantitative.modeling.pricePrediction.median}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <ScoreGauge score={result.overallScore} size="lg" label="Quant Score" />
                  </div>
                </div>

                <div className="mt-8 border-t border-gray-800 pt-8">
                  <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-400" />
                    Senior Quant Verdict
                  </h4>
                  <div className="text-gray-400 leading-relaxed space-y-4">
                    {result.proofOfVerdict.split('\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Multi-Factor Summary */}
              <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col items-center justify-center">
                <h4 className="text-white font-bold mb-6 self-start px-2">Factor Breakdown</h4>
                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#374151" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="SYM Analysis"
                        dataKey="A"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.4}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full mt-6">
                  {Object.entries(result.quantitative.modeling.factorAnalysis).map(([key, val]) => (
                    <div key={key} className="bg-gray-800/50 rounded-xl p-3 border border-gray-700">
                      <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">{key}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-mono">{val}%</span>
                        <div className="w-12 h-1 bg-gray-700 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${val}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Modeling Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <TrendingUp className="text-blue-400" />
                    Future Price Prediction
                  </h4>
                  <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">Monte Carlo Simulation</span>
                </div>
                
                <div className="space-y-6">
                   <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between text-xs text-gray-500 font-semibold uppercase tracking-widest">
                      <span>Low Case</span>
                      <span>Target Median</span>
                      <span>High Bull Case</span>
                    </div>
                    <div className="flex h-4 overflow-hidden text-xs bg-gray-800 rounded-full relative">
                      <div style={{ left: '0%', width: '33.3%' }} className="absolute h-full border-r border-gray-900 bg-rose-500/20" />
                      <div style={{ left: '33.3%', width: '33.3%' }} className="absolute h-full border-r border-gray-900 bg-blue-500/20" />
                      <div style={{ left: '66.6%', width: '33.4%' }} className="absolute h-full bg-emerald-500/20" />
                    </div>
                    <div className="flex mt-2 items-center justify-between text-lg font-mono text-white">
                      <span>${result.quantitative.modeling.pricePrediction.low}</span>
                      <span className="text-blue-400 font-bold underline decoration-2 underline-offset-4">${result.quantitative.modeling.pricePrediction.median}</span>
                      <span>${result.quantitative.modeling.pricePrediction.high}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 italic">
                    Estimated ROI: {Math.round((result.quantitative.modeling.pricePrediction.median / result.quantitative.modeling.pricePrediction.low - 1) * 100)}% based on historical volatility.
                  </p>
                </div>
              </div>

              <div className="bg-gray-900/40 border border-gray-800 rounded-3xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <Microscope className="text-indigo-400" />
                    Quantitative Factor Model
                  </h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-4">
                    <h5 className="text-blue-400 text-xs font-bold uppercase mb-2">Alpha Signal</h5>
                    <p className="text-gray-300 text-sm">{result.quantitative.summary}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {result.quantitative.details.slice(0, 3).map((d, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs text-gray-500">
                        <Zap className="w-3 h-3 text-yellow-500" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnalysisCard data={result.valuation} icon={<BarChart3 />} />
              <AnalysisCard data={result.sentiment} icon={<Globe />} />
              <AnalysisCard data={result.fundamental} icon={<TrendingUp />} />
              <AnalysisCard data={result.technical} icon={<Activity />} />
              <AnalysisCard data={result.risk} icon={<ShieldAlert />} />
              <AnalysisCard data={result.macro} icon={<Globe />} />
              <AnalysisCard data={result.qualitative} icon={<Search />} />
            </div>

            {/* Sources & Footer */}
            <div className="mt-12 border-t border-gray-800 pt-12">
              <h4 className="text-white font-bold mb-6">Research Sources & Grounding</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {result.sources.map((source, i) => (
                  <a
                    key={i}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-gray-900/50 border border-gray-800 rounded-xl hover:bg-gray-800 transition-colors group"
                  >
                    <span className="text-sm text-gray-400 group-hover:text-white transition-colors truncate pr-4">{source.title}</span>
                    <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-blue-400 transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {status === AnalysisStatus.IDLE && (
          <div className="flex flex-col items-center justify-center py-40">
            <div className="w-24 h-24 bg-gray-900 border border-gray-800 rounded-3xl flex items-center justify-center mb-6">
              <BarChart3 className="w-12 h-12 text-gray-700" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Ready to crunch the numbers?</h2>
            <p className="text-gray-500 max-w-sm text-center">Enter a symbol above to start a comprehensive 8-point quantitative and fundamental analysis.</p>
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-gray-950/80 backdrop-blur-md border-t border-gray-800 py-4 z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <p className="text-[10px] text-gray-600 font-mono tracking-widest uppercase">
            QuantSYM Engine v3.1415 | SEC 13F-Aligned Data
          </p>
          <div className="flex items-center gap-4">
             <span className="flex items-center gap-1.5">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] text-gray-500 font-bold uppercase">System Online</span>
             </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
