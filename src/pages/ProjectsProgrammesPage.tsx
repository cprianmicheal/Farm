import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { FolderGit2 } from 'lucide-react';

export const ProjectsProgrammesPage: React.FC = () => {
  const { programmes } = useApp();

  const ongoingProjects = [
    {
      title: 'Kaduna Grain Processing & Export Logistics Hub',
      status: 'Ongoing (85% Complete)',
      budget: '$25,000,000 USD',
      beneficiaries: '15,000 Cereal Farmers',
      location: 'Kaduna Free Trade Zone',
      desc: 'Constructing a 50,000-ton capacity industrial grain cleaning, optical sorting, and rail-linked warehousing terminal.'
    },
    {
      title: 'Benue River Basin Solar Irrigation Corridor',
      status: 'Ongoing (60% Complete)',
      budget: '$18,500,000 USD',
      beneficiaries: '320 Farming Cooperatives',
      location: 'Makurdi & Gboko Corridor',
      desc: 'Installing 450 solar deep-aquifer pumps driving sub-surface drip irrigation for year-round vegetable and tuber cropping.'
    },
    {
      title: 'National Drone Fleet & Soil Telemetry Expansion',
      status: 'Ongoing (70% Complete)',
      budget: '$12,000,000 USD',
      beneficiaries: '45,000 Smallholders',
      location: 'Nationwide (18 States)',
      desc: 'Deploying 120 RTK agricultural spraying drones and 1,500 subterranean soil capacitance sensor probes.'
    }
  ];

  const completedProjects = [
    {
      title: 'Ibadan Regional Mechanisation Service Centre',
      status: 'Completed (Operational)',
      budget: '$8,200,000 USD',
      beneficiaries: '6,400 Farmers',
      location: 'Ibadan, Oyo State',
      desc: 'Fully commissioned tractor leasing depot equipped with 80 high-capacity combine harvesters and certified mechanics.'
    },
    {
      title: 'Greenhouse Horticulture Commercial Incubator',
      status: 'Completed (Operational)',
      budget: '$6,500,000 USD',
      beneficiaries: '450 Female Technicians',
      location: 'Ogun State Basin',
      desc: 'Constructed 45 climate-controlled glass greenhouse units producing export-grade bell peppers and tomatoes.'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <PageHero
        badge="Writing, Publishing & Agro Ventures"
        title="Projects & Programmes Portfolio"
        description="Explore our creative writing projects, published ebooks, biography series, digital branding portfolio, and De LUKE Tenera oil palm plantation initiatives."
        image="/agrotech_processing.jpg"
        icon={<FolderGit2 className="w-3.5 h-3.5 text-[#cca159]" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Featured Programmes Section */}
        <div className="space-y-4">
          <h2 className="typo-h3 text-slate-900 border-b border-slate-200 pb-2">
            Flagship Programmes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programmes.map((p) => (
              <div key={p.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#005930] uppercase">
                  {p.category}
                </span>
                <h3 className="font-bold text-slate-900 text-lg">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.description}</p>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div>Target: <strong className="text-slate-800">{p.targetBeneficiaries}</strong></div>
                  <div className="text-[#005930] font-semibold">{p.impactSummary}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ongoing Infrastructure Projects */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">
            Ongoing Infrastructure Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ongoingProjects.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                    {p.status}
                  </span>
                  <span className="text-xs font-mono text-[#005930] font-bold">{p.budget}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                <div className="text-xs text-slate-500 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Location: {p.location}</span>
                  <span>{p.beneficiaries}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Projects */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">
            Commissioned & Completed Facilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completedProjects.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#005930] border border-emerald-200">
                    {p.status}
                  </span>
                  <span className="text-xs font-mono text-[#005930] font-bold">{p.budget}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
