import React, { useState, useEffect } from 'react';
import { 
  Shield, Zap, Globe, Activity, Landmark, ArrowRight, CheckCircle2, 
  Lock, Hexagon, BarChart3, Network, Server, Cpu, FileText, 
  ChevronRight, ArrowUpRight, DollarSign, PieChart, ShieldCheck, 
  Gavel, Layers, Workflow, Eye, AlertTriangle, Building2, Car, Search
} from 'lucide-react';

const OPAL_BG = "bg-gradient-to-br from-zinc-900 via-black to-zinc-900 shadow-[0_8px_30px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] border border-zinc-800";
const OPAL_TEXT = "bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(251,191,36,0.2)]";

const GlassCard = ({ children, className = '', hover = false }) => (
  <div className={`bg-white/[0.02] backdrop-blur-[40px] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.05)] rounded-3xl overflow-hidden ${hover ? 'hover:bg-white/[0.04] hover:border-white/20 transition-all duration-300' : ''} ${className}`}>
    {children}
  </div>
);

const SectionHeading = ({ title, subtitle, icon: Icon, align = 'left' }) => (
  <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center flex flex-col items-center' : ''}`}>
    <div className={`flex items-center gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
      {Icon && <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-700 flex items-center justify-center"><Icon size={20} className="text-amber-400" /></div>}
      <h2 className={`text-3xl md:text-5xl font-black uppercase tracking-tighter ${OPAL_TEXT}`}>{title}</h2>
    </div>
    <p className={`text-sm md:text-base font-bold text-zinc-400 uppercase tracking-widest max-w-2xl ${align === 'center' ? 'text-center' : ''}`}>{subtitle}</p>
  </div>
);

const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center pt-24 pb-12 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-[#030712]"></div>
      <div className="absolute top-1/4 right-1/4 w-[40vw] h-[40vw] bg-amber-900/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[50vw] h-[50vw] bg-emerald-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8cGF0aCBkPSJNMCAwdjRoNHYtNEgweXoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiIvPjwvc3ZnPg==')] opacity-30"></div>
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span> Series A Data Room
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase leading-[0.9] mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Tokenize the <br/>
          <span className="bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-500 text-transparent bg-clip-text">Jurisdiction.</span><br/>
          <span className={OPAL_TEXT}>Trade the Asset.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 font-bold max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          The Motolot RegOps Protocol bridges the $15 Trillion physical asset market with Web3 liquidity. We automate legal wrappers, eliminate DMV friction, and enable atomic settlement for high-value phygital assets.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <a href="#financials" className="w-full sm:w-auto px-8 py-4 bg-amber-500 text-black font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
            Financial Pro Forma <ArrowRight size={16} />
          </a>
          <a href="#architecture" className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            Systems Audit <Hexagon size={16} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Financials = () => {
  const metrics = [
    { label: 'Target Assets (Y1)', value: '4,500', prefix: '', suffix: '+' },
    { label: 'Projected GMV', value: '350', prefix: '$', suffix: 'M' },
    { label: 'Target Gross Rev', value: '11.55', prefix: '$', suffix: 'M' },
    { label: 'Gross Margin', value: '91', prefix: '', suffix: '%' }
  ];

  return (
    <section className="py-24 bg-[#030712] relative z-10 border-t border-white/5" id="financials">
      <div className="container mx-auto px-6">
        <SectionHeading title="Year 1 Pro Forma" subtitle="Software Margins on Physical Assets" icon={BarChart3} />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {metrics.map((m, i) => (
            <GlassCard key={i} className="p-6 text-center border-emerald-500/20 bg-gradient-to-b from-emerald-950/20 to-black">
              <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2">{m.label}</p>
              <div className="text-4xl md:text-5xl font-black text-white tracking-tighter">
                <span className="text-emerald-500">{m.prefix}</span>{m.value}<span className="text-emerald-500">{m.suffix}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-4">
            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6">Revenue Vectors</h3>
            {[
              { title: 'Minting Fees (Upfront)', desc: '$450 - $8,500 SaaS fee to form legal wrapper & mint HBT.', rev: '$9.9M', color: 'amber' },
              { title: 'L2 Exchange Fees (Volume)', desc: '0.30% atomic protocol fee on every secondary swap.', rev: '$315K', color: 'emerald' },
              { title: 'SaaS Sentinel (Recurring)', desc: '$450/yr for continuous compliance & Vault custody.', rev: '$600K', color: 'cyan' },
              { title: 'Advanced RegOps', desc: '$2,500 DAO deployment & Auto-Resolution fees.', rev: '$735K', color: 'purple' }
            ].map((v, i) => (
              <div key={i} className={`p-5 rounded-2xl border border-${v.color}-500/20 bg-${v.color}-950/10`}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`text-sm font-black text-${v.color}-400 uppercase tracking-widest`}>{v.title}</h4>
                  <span className="text-sm font-mono font-bold text-white">{v.rev}</span>
                </div>
                <p className="text-xs font-bold text-zinc-400">{v.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="md:col-span-2 space-y-8">
            <GlassCard className="p-8 border-white/5 flex flex-col justify-center h-full">
               <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shrink-0">
                    <DollarSign size={32} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight">The SaaS + RegTech Premium</h3>
                    <p className="text-sm font-bold text-zinc-400 mt-2 leading-relaxed">
                      By automating complex legal frameworks (UCC Article 9, state filings) into smart contracts, Motolot achieves an <strong>82%-91% gross margin</strong>. Once an asset is legally bound to the protocol, the switching cost is prohibitively high, creating extreme ecosystem stickiness.
                    </p>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2 border-l-2 border-emerald-500 pl-2">Traditional Auto Logistics</p>
                    <p className="text-3xl font-black text-white">10-15% <span className="text-sm text-zinc-500">Margin</span></p>
                    <p className="text-xs text-zinc-400 mt-2">Heavy physical overhead, manual paperwork, slow transit.</p>
                  </div>
                  <div>
                    <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2 border-l-2 border-amber-500 pl-2">Motolot RegOps</p>
                    <p className="text-3xl font-black text-amber-400">91% <span className="text-sm text-zinc-500">Margin</span></p>
                    <p className="text-xs text-zinc-400 mt-2">Pure data and legal layer arbitrage. Zero inventory risk.</p>
                  </div>
               </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};

const PartnerIntegrations = () => {
  const [activeTab, setActiveTab] = useState('auctions');

  const tabs = [
    { id: 'auctions', label: 'Auction Houses', icon: Gavel },
    { id: 'defi', label: 'DeFi Lending', icon: Landmark },
    { id: 'exotics', label: 'Exotic Dealers', icon: ShieldCheck },
    { id: 'syndicates', label: 'Fractional DAOs', icon: PieChart },
    { id: 'fleets', label: 'Fleet Operators', icon: Car }
  ];

  const content = {
    auctions: {
      title: 'Zero-Day Atomic Settlement',
      problem: 'The "Title Wait". Buyers and sellers are trapped in a 3-to-6-week limbo. Escrow is stalled while physical paper titles are mailed, signed, and processed by backlogged DMVs, causing high drop-off rates.',
      solution: 'Assets are pre-wrapped in Motolot LLCs. At the gavel drop, USDC and the ERC-721 entity token are swapped instantly. Escrow closes in seconds, not weeks. International buyers face zero import friction.',
      metrics: [{ label: 'Escrow/Wire Fees', val: '-98%' }, { label: 'Time-to-Title', val: '0 Days' }, { label: 'Platform Revenue', val: '+ perpetual royalties' }]
    },
    defi: {
      title: 'Liquid Physical Collateral',
      problem: 'Physical vehicles are highly illiquid. Securing a loan against a $250,000 exotic car requires credit checks, physical inspections, tedious TradFi underwriting, and high interest rates.',
      solution: 'Motolot transforms illiquid vehicles into pristine Web3 collateral. Because the asset is legally bound to an on-chain token, users can instantly borrow stablecoins against their car via decentralized pools.',
      metrics: [{ label: 'Max LTV', val: 'Up to 70%' }, { label: 'Credit Checks', val: 'Zero' }, { label: 'UCC-9 Repossession', val: 'Automated' }]
    },
    exotics: {
      title: 'Point-of-Sale Privacy & Tax Routing',
      problem: 'High-Net-Worth buyers face massive state excise taxes, public registry visibility, and wealth profiling when buying multi-million dollar assets.',
      solution: 'White-label embedded SDK. Dealerships route the sale directly into an anonymous Wyoming DAO or Montana Series LLC, legally eliminating point-of-sale sales tax and shielding identity via Zero-Knowledge KYC.',
      metrics: [{ label: 'Public Exposure', val: 'Zero' }, { label: 'Tax Optimization', val: 'Included' }, { label: 'Partner Rev-Share', val: 'Available' }]
    },
    syndicates: {
      title: 'Programmatic Syndication',
      problem: 'Splitting a $10M Yacht among 10 people requires expensive lawyers, complex trust formations, and creates massive friction if one member wants to sell their share.',
      solution: 'Motolot wraps the asset in an FAA Owner Trust or Delaware Marine LLC and fractionalizes the parent token into fungible shares under SEC Reg D/S. Yields are routed automatically.',
      metrics: [{ label: 'Secondary Markets', val: 'Instant' }, { label: 'Cap Table Mgmt', val: 'Automated' }, { label: 'Governance', val: 'On-Chain' }]
    },
    fleets: {
      title: 'Smart Delegation & VMBI Access',
      problem: 'Managing vehicle access across state lines requires complex insurance tracking and physical key handoffs. Traditional fleet management is a logistical nightmare.',
      solution: 'Fleet vehicles are tokenized. Master Token holders mint temporary, time-locked "Delegation Keys" to Apple/Google Wallets. The Vehicle-Machine Blockchain Interface (VMBI) instantly revokes access upon expiration.',
      metrics: [{ label: 'Access Revocation', val: 'Instant' }, { label: 'Multi-State Compliance', val: 'Unified Dashboard' }, { label: 'Stolen Keys Risk', val: 'Zero' }]
    }
  };

  return (
    <section className="py-24 bg-[#0a0f1c] relative z-10 border-t border-white/5" id="partners">
      <div className="container mx-auto px-6">
        <SectionHeading title="Enterprise Distribution" subtitle="Partner Cost & Revenue Assessment" icon={Network} align="center" />
        
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map(t => (
            <button 
              key={t.id} 
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeTab === t.id ? 'bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 border border-zinc-800'}`}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <GlassCard className="p-8 md:p-12 border-amber-500/20 bg-gradient-to-br from-black to-zinc-950">
             <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                   <h3 className="text-3xl font-black text-white uppercase tracking-tight leading-tight">{content[activeTab].title}</h3>
                   
                   <div>
                     <p className="text-xs font-black text-rose-500 uppercase tracking-widest mb-2 flex items-center gap-2"><AlertTriangle size={12}/> The TradFi Pain Point</p>
                     <p className="text-sm font-bold text-zinc-400 leading-relaxed border-l-2 border-rose-900 pl-4">{content[activeTab].problem}</p>
                   </div>
                   
                   <div>
                     <p className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Zap size={12}/> The Motolot Value Prop</p>
                     <p className="text-sm font-bold text-zinc-300 leading-relaxed border-l-2 border-emerald-900 pl-4">{content[activeTab].solution}</p>
                   </div>
                </div>
                
                <div className="flex flex-col justify-center gap-4">
                  {content[activeTab].metrics.map((m, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 flex justify-between items-center">
                      <span className="text-xs font-black text-zinc-500 uppercase tracking-widest">{m.label}</span>
                      <span className="text-xl font-black text-amber-400">{m.val}</span>
                    </div>
                  ))}
                  
                  {activeTab === 'auctions' && (
                    <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
                      <Activity size={16} className="text-emerald-400 shrink-0 mt-1" />
                      <p className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-widest leading-relaxed">
                        Transitioning to Motolot shifts the Auction House from a high-friction Web2 logistical operator into a high-margin Web3 financial platform.
                      </p>
                    </div>
                  )}
                </div>
             </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

const ComplianceArchitecture = () => (
  <section className="py-24 bg-[#030712] relative z-10 border-t border-white/5" id="architecture">
    <div className="container mx-auto px-6">
      <SectionHeading title="Legal & Technical Architecture" subtitle="Systems Audit & Ergonomic Verification" icon={Server} />
      
      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        <GlassCard className="p-8 border-cyan-500/20 bg-gradient-to-br from-cyan-950/20 to-black">
          <Building2 size={32} className="text-cyan-400 mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">The Protocol Layer</h3>
          <p className="text-xs font-black text-cyan-500 uppercase tracking-widest mb-4">Wyoming DAO LLC</p>
          <p className="text-sm font-bold text-zinc-400 leading-relaxed mb-6">
            Acts as the protocol developer, smart contract deployer, and treasury manager. It does not directly own the vehicles, perfectly insulating the DAO from physical asset liability.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            <CheckCircle2 size={12} className="text-cyan-500" /> Multi-Sig Treasury
          </div>
        </GlassCard>

        <GlassCard className="p-8 border-amber-500/20 bg-gradient-to-br from-amber-950/20 to-black">
          <FileText size={32} className="text-amber-400 mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">The Asset Layer</h3>
          <p className="text-xs font-black text-amber-500 uppercase tracking-widest mb-4">State-Level Wrappers</p>
          <p className="text-sm font-bold text-zinc-400 leading-relaxed mb-6">
            Master LLCs with infinitely scalable "Series" (e.g., Montana Series LLC, Delaware Statutory Trust). Each vehicle is legally owned by a distinct Series. The ERC-721 token represents 100% membership interest in that Series.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            <CheckCircle2 size={12} className="text-amber-500" /> Asset Isolation Firewalls
          </div>
        </GlassCard>

        <GlassCard className="p-8 border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 to-black">
          <Shield size={32} className="text-emerald-400 mb-6" />
          <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">Regulatory Compliance</h3>
          <p className="text-xs font-black text-emerald-500 uppercase tracking-widest mb-4">FinCEN & UCC-9</p>
          <p className="text-sm font-bold text-zinc-400 leading-relaxed mb-6">
            Automated Beneficial Ownership Information (BOI) reporting pipeline to FinCEN. Standardized UCC-1 Master Framework for automated financing statements when a DeFi loan is initiated.
          </p>
          <div className="flex items-center gap-2 text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            <CheckCircle2 size={12} className="text-emerald-500" /> Automated OFAC Screening
          </div>
        </GlassCard>
      </div>

      <div className="max-w-4xl mx-auto">
        <GlassCard className="p-8 border-zinc-800 bg-black/40">
           <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
             <Search className="text-amber-400" size={24} /> NMVTIS Oracle Integration
           </h3>
           <p className="text-sm font-bold text-zinc-400 leading-relaxed mb-6">
             Motolot does not blindly trust user-uploaded documents. The A.U.R.A. engine fires a synchronous API request to the federal National Motor Vehicle Title Information System (NMVTIS). If the database flags historical damage or an active loan, the protocol overrides the physical paper, providing the ultimate defense against "Title Washing."
           </p>
           <div className="grid md:grid-cols-2 gap-4">
             <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
               <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2">Total System Time-to-Mint</p>
               <p className="text-2xl font-mono text-emerald-400 font-bold">&lt; 6.35s</p>
               <p className="text-[10px] text-zinc-500 mt-1">Verified via Systems Audit</p>
             </div>
             <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
               <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-2">Fiat-to-Token Escrow</p>
               <p className="text-sm font-bold text-zinc-300 mt-2">Integrates Circle's CCTP. Partners settle in USD/Fiat natively.</p>
             </div>
           </div>
        </GlassCard>
      </div>
    </div>
  </section>
);

const Roadmap = () => {
  const phases = [
    { phase: 'Phase 0', title: 'Testnet & Legal Sandbox', status: 'Completed', details: 'Smart contracts audited. Executed dry runs of LLC formations and token transfers internally.' },
    { phase: 'Phase 1', title: 'Genesis Block / Closed Beta', status: 'In Progress', details: 'Tokenization of 10 to 25 high-value vehicles. Execution of first mainnet collateralized loan.' },
    { phase: 'Phase 2', title: 'The Auction Integration', status: 'Upcoming', details: 'Integrate MOTOLOT SDK with a premier digital auction partner. Prove Atomic Settlement (4 weeks to 4 minutes).' },
    { phase: 'Phase 3', title: 'Public Rollout & DeFi Composability', status: 'Q4 2026', details: 'Public L1 Minting. Integrate assets into established DeFi lending markets (Aave, MakerDAO).' },
    { phase: 'Phase 4', title: 'Multi-State Scale & Fractionalization', status: '2027', details: 'Expand wrappers to Delaware, Texas, Florida. Launch SEC Reg D/S Fractional Syndication engine.' }
  ];

  return (
    <section className="py-24 bg-[#0a0f1c] relative z-10 border-t border-white/5" id="roadmap">
      <div className="container mx-auto px-6">
        <SectionHeading title="Go-To-Market" subtitle="Phased Launch Strategy" icon={Workflow} align="center" />
        
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
            {phases.map((p, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-black shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(255,255,255,0.05)] z-10">
                  <div className={`w-3 h-3 rounded-full ${p.status === 'Completed' ? 'bg-emerald-500' : p.status === 'In Progress' ? 'bg-amber-500 animate-pulse' : 'bg-zinc-600'}`}></div>
                </div>
                
                <GlassCard className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 hover:border-amber-500/30">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-amber-500 uppercase tracking-widest">{p.phase}</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded border ${p.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : p.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-zinc-900 text-zinc-500 border-zinc-800'}`}>
                      {p.status}
                    </span>
                  </div>
                  <h4 className="text-lg font-black text-white uppercase tracking-tight mb-2">{p.title}</h4>
                  <p className="text-xs font-bold text-zinc-400 leading-relaxed">{p.details}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black py-12 border-t border-white/10 relative z-20">
    <div className="container mx-auto px-6 text-center">
      <div className="inline-flex items-center justify-center gap-2 mb-6">
        <Hexagon size={24} className="text-amber-500" />
        <span className="text-xl font-black tracking-widest uppercase text-white">Motolot <span className="text-zinc-600">RegOps</span></span>
      </div>
      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Confidentiality Notice: This document contains forward-looking statements regarding the financial modeling of the Motolot Protocol.</p>
      <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-8">Distributions, yields, and tokenomic variables are subject to regulatory shifts in Uniform Commercial Code (UCC) and SEC guidelines.</p>
      
      <div className="flex justify-center gap-4">
        <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/30 transition-colors"><FileText size={16} /></a>
        <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/30 transition-colors"><Lock size={16} /></a>
        <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/30 transition-colors"><Globe size={16} /></a>
      </div>
    </div>
  </footer>
);

export default function Prospectus() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] text-zinc-200 font-sans selection:bg-amber-500/30 relative">
      
      {/* Sticky Nav */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Hexagon size={20} className="text-amber-500" />
            <span className="font-black text-white tracking-widest uppercase text-sm">Motolot</span>
          </div>
          <div className="hidden md:flex gap-6">
            <a href="#financials" className="text-xs font-black text-zinc-400 uppercase tracking-widest hover:text-white transition-colors">Economics</a>
            <a href="#partners" className="text-xs font-black text-zinc-400 uppercase tracking-widest hover:text-white transition-colors">Partners</a>
            <a href="#architecture" className="text-xs font-black text-zinc-400 uppercase tracking-widest hover:text-white transition-colors">Architecture</a>
            <a href="#roadmap" className="text-xs font-black text-zinc-400 uppercase tracking-widest hover:text-white transition-colors">Roadmap</a>
          </div>
          <button className="px-4 py-2 bg-white/10 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-colors flex items-center gap-2">
            <Lock size={12} /> Data Room Login
          </button>
        </div>
      </nav>

      <Hero />
      <Financials />
      <PartnerIntegrations />
      <ComplianceArchitecture />
      <Roadmap />
      <Footer />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        html { scroll-behavior: smooth; }
      `}} />
    </div>
  );
}