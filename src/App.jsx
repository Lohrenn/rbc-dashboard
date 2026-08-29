import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  ComposedChart
} from 'recharts';
import {
  ShieldCheck,
  Cpu,
  Leaf,
  Award,
  ArrowUpRight,
  BarChart2,
  Activity,
  Target,
  Zap,
  Globe,
  Users,
  Sliders,
  CheckCircle2,
  Download,
  ExternalLink
} from 'lucide-react';

const PRIMARY_BLUE = '#0051A5';
const SECONDARY_GOLD = '#FFC72C';
const DARK_NAVY = '#0A192F';
const CARD_BG = '#FFFFFF';
const TEXT_DARK = '#0F172A';

// Historical & Forecast Financial Data
const HISTORICAL_PERFORMANCE = [
  { year: 'FY2021', revenue: 49700, netIncome: 16050, roe: 18.6, nim: 1.48, cet1: 13.7, eps: 11.19 },
  { year: 'FY2022', revenue: 48988, netIncome: 15808, roe: 16.4, nim: 1.53, cet1: 12.6, eps: 11.06 },
  { year: 'FY2023', revenue: 52100, netIncome: 14860, roe: 14.2, nim: 1.50, cet1: 13.0, eps: 10.38 },
  { year: 'FY2024', revenue: 57344, netIncome: 16240, roe: 14.4, nim: 1.54, cet1: 13.2, eps: 11.25 },
  { year: 'FY2025', revenue: 66605, netIncome: 20369, roe: 16.3, nim: 1.62, cet1: 13.5, eps: 14.07 }
];

// Segment Performance Data (FY2025)
const SEGMENT_DATA = [
  { name: 'Personal Banking', netIncome: 7105, fy24: 5920, growth: 20.0, share: 34.9, color: '#0051A5' },
  { name: 'Capital Markets', netIncome: 5393, fy24: 4574, growth: 17.9, share: 26.5, color: '#1E40AF' },
  { name: 'Wealth Management', netIncome: 4289, fy24: 3423, growth: 25.3, share: 21.1, color: '#3B82F6' },
  { name: 'Commercial Banking', netIncome: 3020, fy24: 2817, growth: 7.2, share: 14.8, color: '#60A5FA' },
  { name: 'Insurance', netIncome: 828, fy24: 729, growth: 13.6, share: 4.1, color: '#93C5FD' }
];

// Quarterly NIM & Spread Waterfalls
const QUARTERLY_NIM = [
  { qtr: 'Q1 25', nim: 1.56, personal: 1.88, commercial: 2.15 },
  { qtr: 'Q2 25', nim: 1.59, personal: 1.91, commercial: 2.18 },
  { qtr: 'Q3 25', nim: 1.61, personal: 1.94, commercial: 2.21 },
  { qtr: 'Q4 25', nim: 1.62, personal: 1.96, commercial: 2.24 }
];

// Client Assets (AUA / AUM) by Region
const CLIENT_ASSETS = [
  { region: 'Canada', aua: 3600, aum: 980 },
  { region: 'United States', aua: 1450, aum: 420 },
  { region: 'International', aua: 550, aum: 170 }
];

// AI Value Creation Trajectory ($M)
const AI_VALUE_TRAJECTORY = [
  { year: '2023', value: 180, modelsDeployed: 120, target: 200 },
  { year: '2024', value: 340, modelsDeployed: 210, target: 350 },
  { year: '2025', value: 520, modelsDeployed: 340, target: 500 },
  { year: '2026 (Est)', value: 710, modelsDeployed: 480, target: 700 },
  { year: '2027 (Target)', value: 950, modelsDeployed: 650, target: 1000 }
];

// Efficiency Ratio Comparison
const EFFICIENCY_TREND = [
  { year: 'FY2022', ratio: 58.4 },
  { year: 'FY2023', ratio: 60.1 },
  { year: 'FY2024', ratio: 59.7 },
  { year: 'FY2025', ratio: 54.9 },
  { year: 'FY2026 Target', ratio: 53.5 }
];

// Sustainable Finance & Climate Progress ($B)
const ESG_CAPITAL_ALLOCATION = [
  { category: 'Renewable Energy Financing', deployed: 42.5, goal: 60 },
  { category: 'Clean Tech & Decarbonization', deployed: 28.0, goal: 40 },
  { category: 'Green & Transition Bonds', deployed: 35.2, goal: 50 },
  { category: 'Climate Innovation Fund', deployed: 0.65, goal: 1.0 }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('csuite');
  const [currency, setCurrency] = useState('CAD'); // CAD or USD
  const [exchangeRate] = useState(0.74); // CAD to USD conversion factor
  
  // Interactive Sensitivity Model State
  const [rateShift, setRateShift] = useState(0); // bps (-50 to +50)
  const [aiEfficiencyBoost, setAiEfficiencyBoost] = useState(1.2); // % impact
  const [pclAdjustment, setPclAdjustment] = useState(0); // bps (-10 to +20)

  // Currency Formatter Helper
  const fmt = (valInCAD, isBillion = true) => {
    const multiplier = currency === 'USD' ? exchangeRate : 1;
    const converted = valInCAD * multiplier;
    const prefix = currency === 'USD' ? 'US$' : 'C$';
    
    if (isBillion) {
      return `${prefix}${(converted / 1000).toFixed(1)}B`;
    }
    return `${prefix}${converted.toLocaleString(undefined, { maximumFractionDigits: 0 })}M`;
  };

  const simulated2026 = useMemo(() => {
    // Baseline FY25 figures
    let netIncome = 20369; 
    let roe = 16.3;
    let eps = 14.07;
    let efficiency = 54.9;

    // Rate impact: +25 bps rate shift ~ +C$350M Net Interest Income
    const rateImpactM = (rateShift / 25) * 350;
    
    // AI Efficiency: Each 0.5% boost reduces operating costs by C$220M
    const aiCostSavingsM = (aiEfficiencyBoost / 0.5) * 220;
    
    // PCL Impact: Each 5 bps shift alters credit loss by C$300M
    const pclImpactM = (pclAdjustment / 5) * 300;

    const totalIncomeAdjust = rateImpactM + aiCostSavingsM - pclImpactM;
    const netIncomeAdjust = totalIncomeAdjust * (1 - 0.27); // Tax adjusted ~27%

    const simNetIncome = netIncome + netIncomeAdjust;
    const simEps = eps * (simNetIncome / netIncome);
    const simRoe = roe * (simNetIncome / netIncome);
    const simEfficiency = efficiency - (aiEfficiencyBoost * 0.8) - (rateShift > 0 ? 0.4 : 0);

    return {
      netIncome: simNetIncome,
      eps: simEps,
      roe: simRoe,
      efficiency: Math.max(50, simEfficiency),
      incomeDelta: netIncomeAdjust
    };
  }, [rateShift, aiEfficiencyBoost, pclAdjustment]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12">
      {/* Top Header Navbar */}
      <header className="bg-[#0A192F] text-white border-b border-slate-700 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Royal Bank of Canada
                <span className="text-xs font-normal bg-blue-900/80 text-blue-200 px-2 py-0.5 rounded-full border border-blue-700">
                  FY2025 Executive Intelligence
                </span>
              </h1>
              <p className="text-xs text-slate-400">Enterprise Financial & Strategic Command Dashboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Currency Selector Toggle */}
            <div className="bg-slate-800 p-1 rounded-lg flex items-center text-xs border border-slate-700">
              <button
                onClick={() => setCurrency('CAD')}
                className={`px-2.5 py-1 rounded font-medium transition ${
                  currency === 'CAD' ? 'bg-[#0051A5] text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                CAD (C$)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded font-medium transition ${
                  currency === 'USD' ? 'bg-[#0051A5] text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Top Strategic Headline Metrics Banner */}
      <div className="bg-[#0051A5] text-white py-5 shadow-inner border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Metric 1 */}
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/15 transition">
              <div className="flex justify-between items-start text-blue-100 text-xs font-medium">
                <span>Net Income (FY2025)</span>
                <span className="flex items-center text-emerald-300 font-semibold bg-emerald-950/50 px-1.5 py-0.5 rounded text-[10px]">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +25.4% YoY
                </span>
              </div>
              <div className="text-2xl font-extrabold mt-1 text-white">
                {fmt(20369)}
              </div>
              <p className="text-[11px] text-blue-200 mt-1">vs C$16.24B in FY24 (HSBC integration benefit)</p>
            </div>

            {/* Metric 2 */}
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/15 transition">
              <div className="flex justify-between items-start text-blue-100 text-xs font-medium">
                <span>Return on Equity (ROE)</span>
                <span className="flex items-center text-emerald-300 font-semibold bg-emerald-950/50 px-1.5 py-0.5 rounded text-[10px]">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +190 bps
                </span>
              </div>
              <div className="text-2xl font-extrabold mt-1 text-white">
                16.3%
              </div>
              <p className="text-[11px] text-blue-200 mt-1">Target for FY26 updated to 17.0%+</p>
            </div>

            {/* Metric 3 */}
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/15 transition">
              <div className="flex justify-between items-start text-blue-100 text-xs font-medium">
                <span>Diluted EPS</span>
                <span className="flex items-center text-emerald-300 font-semibold bg-emerald-950/50 px-1.5 py-0.5 rounded text-[10px]">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> +25.1% YoY
                </span>
              </div>
              <div className="text-2xl font-extrabold mt-1 text-white">
                {currency === 'USD' ? `$${(14.07 * exchangeRate).toFixed(2)}` : 'C$14.07'}
              </div>
              <p className="text-[11px] text-blue-200 mt-1">Exceeds medium-term CAGR goal (7%+)</p>
            </div>

            {/* Metric 4 */}
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:bg-white/15 transition">
              <div className="flex justify-between items-start text-blue-100 text-xs font-medium">
                <span>CET1 Capital Ratio</span>
                <span className="flex items-center text-emerald-300 font-semibold bg-emerald-950/50 px-1.5 py-0.5 rounded text-[10px]">
                  <CheckCircle2 className="w-3 h-3 mr-0.5" /> Well Capitalized
                </span>
              </div>
              <div className="text-2xl font-extrabold mt-1 text-white">
                13.5%
              </div>
              <p className="text-[11px] text-blue-200 mt-1">+30 bps expansion over FY24 baseline</p>
            </div>

          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-slate-200 bg-white rounded-t-xl px-4 pt-3 shadow-sm flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('csuite')}
            className={`flex items-center gap-2 pb-3 px-4 text-sm font-semibold border-b-2 transition ${
              activeTab === 'csuite'
                ? 'border-[#0051A5] text-[#0051A5]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            1. Executive C-Suite Overview
          </button>

          <button
            onClick={() => setActiveTab('segments')}
            className={`flex items-center gap-2 pb-3 px-4 text-sm font-semibold border-b-2 transition ${
              activeTab === 'segments'
                ? 'border-[#0051A5] text-[#0051A5]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            2. Business Segments & Spreads
          </button>

          <button
            onClick={() => setActiveTab('innovation')}
            className={`flex items-center gap-2 pb-3 px-4 text-sm font-semibold border-b-2 transition ${
              activeTab === 'innovation'
                ? 'border-[#0051A5] text-[#0051A5]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Cpu className="w-4 h-4" />
            3. AI & Efficiency Engine
          </button>

          <button
            onClick={() => setActiveTab('esg')}
            className={`flex items-center gap-2 pb-3 px-4 text-sm font-semibold border-b-2 transition ${
              activeTab === 'esg'
                ? 'border-[#0051A5] text-[#0051A5]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Leaf className="w-4 h-4" />
            4. ESG & Sustainable Capital
          </button>
        </div>

        {/* TAB 1: EXECUTIVE C-SUITE OVERVIEW */}
        {activeTab === 'csuite' && (
          <div className="mt-6 space-y-6">
            
            {/* Interactive Scenario Simulator Card */}
            <div className="bg-gradient-to-r from-slate-900 to-[#0A192F] text-white p-6 rounded-2xl shadow-lg border border-slate-700">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-yellow-400" />
                    <h2 className="text-lg font-bold text-white">Interactive Executive Scenario & Sensitivity Modeler</h2>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">
                    Simulate FY2026 earnings projections by adjusting interest rate shifts, AI operational cost savings, and PCL provisions.
                  </p>
                </div>
                <div className="bg-blue-900/50 px-4 py-2 rounded-xl border border-blue-500/30 flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-slate-400 block">Projected 2026 Net Income</span>
                    <span className="text-base font-bold text-emerald-400">{fmt(simulated2026.netIncome)}</span>
                  </div>
                  <div className="border-l border-slate-700 pl-4">
                    <span className="text-slate-400 block">Projected ROE</span>
                    <span className="text-base font-bold text-yellow-300">{simulated2026.roe.toFixed(1)}%</span>
                  </div>
                  <div className="border-l border-slate-700 pl-4">
                    <span className="text-slate-400 block">Projected EPS</span>
                    <span className="text-base font-bold text-white">
                      {currency === 'USD' ? `$${(simulated2026.eps * exchangeRate).toFixed(2)}` : `C$${simulated2026.eps.toFixed(2)}`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 text-xs">
                {/* Rate Shift Slider */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300 font-medium">Interest Rate Movement (bps)</span>
                    <span className="font-bold text-blue-400">{rateShift > 0 ? `+${rateShift}` : rateShift} bps</span>
                  </div>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    step="25"
                    value={rateShift}
                    onChange={(e) => setRateShift(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>-50 bps (Cuts)</span>
                    <span>Flat</span>
                    <span>+50 bps (Hikes)</span>
                  </div>
                </div>

                {/* AI Efficiency Boost */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300 font-medium">AI Operating Cost Savings Boost</span>
                    <span className="font-bold text-emerald-400">+{aiEfficiencyBoost}% p.a.</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3.0"
                    step="0.5"
                    value={aiEfficiencyBoost}
                    onChange={(e) => setAiEfficiencyBoost(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>0% (Standard)</span>
                    <span>+1.5%</span>
                    <span>+3.0% (Aggressive)</span>
                  </div>
                </div>

                {/* PCL Provisioning */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300 font-medium">PCL Credit Loss Adj. (bps)</span>
                    <span className="font-bold text-amber-400">{pclAdjustment > 0 ? `+${pclAdjustment}` : pclAdjustment} bps</span>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="20"
                    step="5"
                    value={pclAdjustment}
                    onChange={(e) => setPclAdjustment(Number(e.target.value))}
                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>-10 bps (Soft landing)</span>
                    <span>0 bps</span>
                    <span>+20 bps (Macro stress)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: 5-Year Financial Trajectory & Shareholder Returns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Chart: 5-Year Revenue & Net Income Trajectory */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">5-Year Enterprise Revenue & Earnings Trajectory</h3>
                    <p className="text-xs text-slate-500">Continuous expansion reaching record C$20.37B Net Income</p>
                  </div>
                  <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded font-semibold border border-blue-200">
                    5-Yr CAGR: +10.2%
                  </span>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={HISTORICAL_PERFORMANCE}>
                      <XAxis dataKey="year" stroke="#64748B" fontSize={11} />
                      <YAxis yAxisId="left" stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v/1000}B`} />
                      <YAxis yAxisId="right" orientation="right" stroke="#0051A5" fontSize={11} tickFormatter={(v) => `${v}%`} />
                      <Tooltip formatter={(value, name) => [typeof value === 'number' && name.includes('roe') ? `${value}%` : `$${value}M`, name]} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar yAxisId="left" dataKey="revenue" name="Total Revenue ($M)" fill="#0051A5" radius={[4, 4, 0, 0]} />
                      <Bar yAxisId="left" dataKey="netIncome" name="Net Income ($M)" fill="#FFC72C" radius={[4, 4, 0, 0]} />
                      <Line yAxisId="right" type="monotone" dataKey="roe" name="ROE (%)" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart: Capital & Shareholder Returns Breakdown */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Capital Allocation & Shareholder Returns</h3>
                    <p className="text-xs text-slate-500">C$11.3B total returned to shareholders in FY2025</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-600 font-bold block">Payout Ratio: 44.2%</span>
                    <span className="text-[10px] text-slate-400">Within 40-50% Target Band</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
                    <span className="text-xs text-blue-800 font-medium block">Dividends Paid</span>
                    <span className="text-xl font-bold text-[#0051A5]">{fmt(8120)}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">C$5.88 per common share (+8% YoY)</span>
                  </div>
                  <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 text-center">
                    <span className="text-xs text-amber-800 font-medium block">Share Buybacks (NCIB)</span>
                    <span className="text-xl font-bold text-amber-700">{fmt(3180)}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">22.4M common shares repurchased</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-medium text-slate-700">Medium-Term EPS Target</span>
                    <span className="font-bold text-slate-900">7% - 10%+ CAGR</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Exceeded (25.1%)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-medium text-slate-700">Target ROE Range</span>
                    <span className="font-bold text-slate-900">16.0% - 17.0%+</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Achieved (16.3%)</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-medium text-slate-700">CET1 Capital Buffer</span>
                    <span className="font-bold text-slate-900">&gt; 12.5% Minimum</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">13.5% (+100 bps buffer)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Row 3: Risk Radar Summary & Provision for Credit Losses (PCL) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                Enterprise Risk Radar & Provision for Credit Losses (PCL) Profile
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-500">PCL on Impaired Loans</div>
                  <div className="text-lg font-bold text-slate-900 mt-1">37 bps (0.37%)</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">vs 28 bps in FY2024 (+9 bps)</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-500">Total PCL Ratio</div>
                  <div className="text-lg font-bold text-slate-900 mt-1">42 bps</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Well contained under macro stress</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-500">Gross Impaired Loans (GIL)</div>
                  <div className="text-lg font-bold text-slate-900 mt-1">0.58%</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Supported by prime Canadian residential mortgage portfolio</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-slate-500">Liquidity Coverage Ratio (LCR)</div>
                  <div className="text-lg font-bold text-slate-900 mt-1">131%</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Strong surplus liquidity position</div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: BUSINESS SEGMENT PERFORMANCE */}
        {activeTab === 'segments' && (
          <div className="mt-6 space-y-6">
            
            {/* Segment Matrix Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Segment Earnings Share Donut */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm mb-1">FY2025 Segment Earnings Mix</h3>
                <p className="text-xs text-slate-500 mb-4">Diversified across 5 key operating arms</p>
                
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={SEGMENT_DATA}
                        dataKey="netIncome"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={4}
                      >
                        {SEGMENT_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => [fmt(val), 'Net Income']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-1.5 text-xs mt-2">
                  {SEGMENT_DATA.map((seg) => (
                    <div key={seg.name} className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }}></span>
                        <span className="text-slate-700 font-medium">{seg.name}</span>
                      </div>
                      <span className="font-bold text-slate-900">{fmt(seg.netIncome)} ({seg.share}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Segment Comparison Bar Chart */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Segment Net Income Growth (FY24 vs FY25)</h3>
                    <p className="text-xs text-slate-500">Strong double-digit performance across Wealth, Personal & Capital Markets</p>
                  </div>
                  <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded">
                    Overall Enterprise: +25.4%
                  </span>
                </div>

                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={SEGMENT_DATA} layout="vertical" margin={{ left: 20 }}>
                      <XAxis type="number" stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v/1000}B`} />
                      <YAxis type="category" dataKey="name" stroke="#64748B" fontSize={11} width={120} />
                      <Tooltip formatter={(v) => [fmt(v), 'Net Income']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="fy24" name="FY2024 Net Income" fill="#94A3B8" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="netIncome" name="FY2025 Net Income" fill="#0051A5" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Net Interest Margin & Spreads Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* NIM Quarterly Waterfall */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Net Interest Margin (NIM) & Spread Trends</h3>
                    <p className="text-xs text-slate-500">Expanding spreads driven by higher reinvestment yields</p>
                  </div>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded">
                    FY25 NIM: 1.62% (+8 bps)
                  </span>
                </div>

                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={QUARTERLY_NIM}>
                      <XAxis dataKey="qtr" stroke="#64748B" fontSize={11} />
                      <YAxis stroke="#64748B" fontSize={11} domain={[1.4, 2.4]} tickFormatter={(v) => `${v}%`} />
                      <Tooltip formatter={(v) => [`${v}%`, '']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="commercial" name="Commercial Spread (%)" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="personal" name="Personal Spread (%)" stroke="#10B981" strokeWidth={2} />
                      <Line type="monotone" dataKey="nim" name="Total NIM (%)" stroke="#0051A5" strokeWidth={3} dot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Wealth Management AUA & AUM Growth */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">Wealth Client Asset Accumulation (AUA / AUM)</h3>
                    <p className="text-xs text-slate-500">Total Assets Under Administration reached C$5.6 Trillion</p>
                  </div>
                  <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded">
                    AUA +13% | AUM +17%
                  </span>
                </div>

                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CLIENT_ASSETS}>
                      <XAxis dataKey="region" stroke="#64748B" fontSize={11} />
                      <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v}B`} />
                      <Tooltip formatter={(v) => [`$${v}B`, '']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="aua" name="Assets Under Admin (AUA $B)" fill="#1E40AF" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="aum" name="Assets Under Mgmt (AUM $B)" fill="#FFC72C" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 3: INNOVATION, AI & OPERATIONAL EFFICIENCY */}
        {activeTab === 'innovation' && (
          <div className="mt-6 space-y-6">
            
            {/* AI Value Creation Banner */}
            <div className="bg-gradient-to-r from-blue-900 via-[#0051A5] to-indigo-900 text-white p-6 rounded-2xl shadow-md">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="bg-yellow-400 text-slate-900 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    Evident AI Index #1 Global Bank
                  </span>
                  <h2 className="text-xl font-bold">Enterprise AI Value Acceleration Target: C$1.0 Billion by 2027</h2>
                  <p className="text-xs text-blue-100 mt-1 max-w-2xl">
                    Deploying generative AI & machine learning models across fraud prevention, personalized client recommendations (RBC Assist), and capital markets trading algorithmic routing.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 text-center min-w-[200px]">
                  <span className="text-xs text-blue-200 block">FY2025 AI Value Generated</span>
                  <span className="text-3xl font-extrabold text-yellow-300 mt-1">{fmt(520)}</span>
                  <span className="text-[10px] text-emerald-300 font-semibold block mt-0.5">+52% YoY Expansion</span>
                </div>
              </div>
            </div>

            {/* AI Trajectory & Tech Metrics */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* AI Value Chart */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 lg:col-span-2">
                <h3 className="font-bold text-slate-900 text-sm mb-1">AI Value Realization Curve ($M) vs Target</h3>
                <p className="text-xs text-slate-500 mb-4">Tracking annualized revenue lift and direct operational savings</p>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={AI_VALUE_TRAJECTORY}>
                      <XAxis dataKey="year" stroke="#64748B" fontSize={11} />
                      <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v}M`} />
                      <Tooltip formatter={(v) => [`$${v}M`, '']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Area type="monotone" dataKey="value" name="Actual / Projected Value ($M)" stroke="#0051A5" fill="#0051A5" fillOpacity={0.15} strokeWidth={3} />
                      <Line type="monotone" dataKey="target" name="Strategic Target ($M)" stroke="#FFC72C" strokeWidth={2} strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Tech Scaling Cards */}
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-3">
                  <div className="p-2.5 bg-blue-50 text-[#0051A5] rounded-xl font-bold">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">RBC Assist Adoption</h4>
                    <p className="text-sm font-extrabold text-[#0051A5] mt-0.5">25,000+ Active Staff</p>
                    <p className="text-[11px] text-slate-500 mt-1">Generative AI assistant cutting response times by 35% in call centers.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">Borealis AI & Intellectual Property</h4>
                    <p className="text-sm font-extrabold text-amber-600 mt-0.5">635+ AI Patents Filed</p>
                    <p className="text-[11px] text-slate-500 mt-1">Leading Canadian financial institution in proprietary AI research.</p>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl font-bold">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">Automated Fraud Defense</h4>
                    <p className="text-sm font-extrabold text-emerald-600 mt-0.5">C$240M Losses Prevented</p>
                    <p className="text-[11px] text-slate-500 mt-1">Real-time deep learning model scanning 1.2B transactions monthly.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Operating Efficiency Ratio Bar Chart */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Operating Efficiency Ratio Trend (%)</h3>
                  <p className="text-xs text-slate-500">Lower is better: Demonstrates positive operating leverage (480 bps YoY gain)</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded">
                  FY2025: 54.9%
                </span>
              </div>

              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EFFICIENCY_TREND}>
                    <XAxis dataKey="year" stroke="#64748B" fontSize={11} />
                    <YAxis domain={[50, 65]} stroke="#64748B" fontSize={11} tickFormatter={(v) => `${v}%`} />
                    <Tooltip formatter={(v) => [`${v}%`, 'Efficiency Ratio']} />
                    <Bar dataKey="ratio" name="Efficiency Ratio (%)" fill="#0051A5" radius={[4, 4, 0, 0]}>
                      {EFFICIENCY_TREND.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.year.includes('2025') ? '#10B981' : '#0051A5'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: ESG & SUSTAINABLE CAPITAL */}
        {activeTab === 'esg' && (
          <div className="mt-6 space-y-6">
            
            {/* ESG Banner */}
            <div className="bg-emerald-900 text-white p-6 rounded-2xl shadow-sm border border-emerald-800">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-emerald-400" />
                    <h2 className="text-lg font-bold">Sustainable Finance & Climate Capital Commitments</h2>
                  </div>
                  <p className="text-xs text-emerald-200 mt-1 max-w-2xl">
                    Mobilizing capital to support net-zero transition, clean tech innovation, and community investments across Canada and global markets.
                  </p>
                </div>
                <div className="bg-emerald-950/60 p-3 rounded-xl border border-emerald-700/50 text-center">
                  <span className="text-xs text-emerald-300 block">Climate Capital Target</span>
                  <span className="text-2xl font-extrabold text-white">C$500 Billion</span>
                  <span className="text-[10px] text-emerald-400 block">By 2030 (Over C$100B deployed in FY25)</span>
                </div>
              </div>
            </div>

            {/* Climate Capital Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Deployed vs Goal Chart */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 text-sm mb-1">Sustainable Capital Deployment ($B)</h3>
                <p className="text-xs text-slate-500 mb-4">Progress across core renewable and decarbonization financing pools</p>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ESG_CAPITAL_ALLOCATION} layout="vertical">
                      <XAxis type="number" stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v}B`} />
                      <YAxis type="category" dataKey="category" stroke="#64748B" fontSize={10} width={150} />
                      <Tooltip formatter={(v) => [`$${v}B`, '']} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Bar dataKey="deployed" name="Deployed ($B)" fill="#10B981" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="goal" name="2030 Target Goal ($B)" fill="#E2E8F0" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Stakeholder & Community Impact Grid */}
              <div className="space-y-4">
                
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-600" />
                      <h4 className="font-bold text-slate-900 text-xs">RBC Future Launch Commitment</h4>
                    </div>
                    <span className="text-xs bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded">Completed</span>
                  </div>
                  <p className="text-lg font-bold text-[#0051A5] mt-2">C$500 Million Invested</p>
                  <p className="text-xs text-slate-500 mt-1">Supported over 6.9 million young Canadians with skill development, networking, and mental health resources.</p>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-emerald-600" />
                      <h4 className="font-bold text-slate-900 text-xs">Global Foundation Donations</h4>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded">FY2025</span>
                  </div>
                  <p className="text-lg font-bold text-emerald-700 mt-2">C$209+ Million</p>
                  <p className="text-xs text-slate-500 mt-1">Granted to non-profit organizations globally focusing on climate solutions, youth health, and economic empowerment.</p>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-amber-500" />
                      <h4 className="font-bold text-slate-900 text-xs">Avion Rewards Expansion</h4>
                    </div>
                    <span className="text-xs bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded">Loyalty #1</span>
                  </div>
                  <p className="text-lg font-bold text-amber-600 mt-2">15 Million+ Active Members</p>
                  <p className="text-xs text-slate-500 mt-1">Largest financial loyalty ecosystem in Canada driving customer engagement and partner integration.</p>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center text-xs text-slate-400 border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-left">
          <p>© Royal Bank of Canada (RBC) Enterprise Intelligence Portal. Internal C-Suite Executive Report FY2025.</p>
          <p className="mt-0.5 text-slate-500">All financial metrics subject to audited year-end financial statement disclosures.</p>
        </div>
        
        {/* Gemini Mention Link */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
        </div>
      </footer>
    </div>
  );
}